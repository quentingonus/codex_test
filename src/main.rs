use axum::{Json, Router, extract::Query, http::StatusCode, routing::get};
use serde_json::{Value, json};
use std::{collections::HashMap, env};

async fn health() -> Json<Value> {
    Json(json!({"status": "ok"}))
}

async fn echo(Query(params): Query<HashMap<String, String>>) -> (StatusCode, Json<Value>) {
    match params.get("message").filter(|message| !message.is_empty()) {
        Some(message) => (
            StatusCode::OK,
            Json(json!({"message": message, "instance": env::var("FIXTURE_MESSAGE").ok()})),
        ),
        None => (
            StatusCode::BAD_REQUEST,
            Json(json!({"error": "Provide a message."})),
        ),
    }
}

#[tokio::main]
async fn main() -> std::io::Result<()> {
    let host = env::var("HOST").unwrap_or_else(|_| "0.0.0.0".into());
    let port = env::var("PORT").unwrap_or_else(|_| "3000".into());
    let listener = tokio::net::TcpListener::bind(format!("{host}:{port}")).await?;
    let app = Router::new()
        .route("/health", get(health))
        .route("/api/echo", get(echo));
    axum::serve(listener, app).await
}
