use actix_web::{App, HttpResponse, HttpServer, get, web};
use serde_json::json;
use std::{collections::HashMap, env};

#[get("/health")]
async fn health() -> HttpResponse {
    HttpResponse::Ok().json(json!({"status": "ok"}))
}

#[get("/api/echo")]
async fn echo(params: web::Query<HashMap<String, String>>) -> HttpResponse {
    match params.get("message").filter(|message| !message.is_empty()) {
        Some(message) => {
            HttpResponse::Ok().json(json!({"message": message, "instance": env::var("FIXTURE_MESSAGE").ok()}))
        }
        None => HttpResponse::BadRequest().json(json!({"error": "Provide a message."})),
    }
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let host = env::var("HOST").unwrap_or_else(|_| "0.0.0.0".into());
    let port = env::var("PORT").unwrap_or_else(|_| "3000".into());
    HttpServer::new(|| App::new().service(health).service(echo))
        .workers(1)
        .bind(format!("{host}:{port}"))?
        .run()
        .await
}
