use serde_json::json;
use std::env;
use std::io::{BufRead, BufReader, Read, Write};
use std::net::{TcpListener, TcpStream};
use std::time::Duration;

fn serve(mut stream: TcpStream) -> std::io::Result<()> {
    stream.set_read_timeout(Some(Duration::from_secs(2)))?;
    stream.set_write_timeout(Some(Duration::from_secs(2)))?;
    let mut request = String::new();
    let mut reader = BufReader::new(&stream).take(16 * 1024);
    reader.read_line(&mut request)?;
    let mut header = String::new();
    loop {
        header.clear();
        if reader.read_line(&mut header)? == 0 || header == "\r\n" {
            break;
        }
    }
    let mut parts = request.split_whitespace();
    let method = parts.next();
    let target = parts.next().unwrap_or("");
    let (path, query) = target.split_once('?').unwrap_or((target, ""));
    let (status, body) = match (method, path) {
        (Some("GET"), "/health") => ("200 OK", json!({"status": "ok"})),
        (Some("GET"), "/api/echo") => {
            let message = form_urlencoded::parse(query.as_bytes())
                .find_map(|(key, value)| (key == "message" && !value.is_empty()).then_some(value));
            match message {
                Some(value) => (
                    "200 OK",
                    json!({"message": value, "instance": env::var("FIXTURE_MESSAGE").ok()}),
                ),
                None => ("400 Bad Request", json!({"error": "Provide a message."})),
            }
        }
        _ => ("404 Not Found", json!({"error": "Page not found."})),
    };
    let payload = body.to_string();
    write!(
        stream,
        "HTTP/1.1 {status}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{payload}",
        payload.len()
    )
}

fn main() -> std::io::Result<()> {
    let host = env::var("HOST").unwrap_or_else(|_| "0.0.0.0".into());
    let port = env::var("PORT").unwrap_or_else(|_| "3000".into());
    let listener = TcpListener::bind(format!("{host}:{port}"))?;
    for stream in listener.incoming() {
        if let Ok(stream) = stream {
            let _ = serve(stream);
        }
    }
    Ok(())
}
