import os
from fasthtml.core import FastHTML
from starlette.responses import JSONResponse

app = FastHTML(sess_cls=None, secret_key=os.environ["FASTHTML_SESSION_KEY"])


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/echo")
def echo(message: str = ""):
    if not message:
        return JSONResponse({"error": "Provide a message."}, status_code=400)
    return {"message": message, "instance": os.getenv("FIXTURE_MESSAGE")}
