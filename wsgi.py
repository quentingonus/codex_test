import os
from flask import Flask, request

app = Flask(__name__)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/echo")
def echo():
    message = request.args.get("message")
    if not message:
        return {"error": "Provide a message."}, 400
    return {"message": message, "instance": os.getenv("FIXTURE_MESSAGE")}
