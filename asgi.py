import os
from fastapi import FastAPI, HTTPException

app = FastAPI()


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/echo")
def echo(message: str = ""):
    if not message:
        raise HTTPException(400, "Provide a message.")
    return {"message": message, "instance": os.getenv("FIXTURE_MESSAGE")}
