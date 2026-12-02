import json
import os
from urllib.parse import parse_qs


async def app(scope, receive, send):
    if scope["type"] == "lifespan":
        while True:
            event = await receive()
            if event["type"] == "lifespan.startup":
                await send({"type": "lifespan.startup.complete"})
            if event["type"] == "lifespan.shutdown":
                await send({"type": "lifespan.shutdown.complete"})
                return

    if scope["path"] == "/health":
        status, body = 200, {"status": "ok"}
    elif scope["path"] == "/api/echo":
        message = parse_qs(scope["query_string"].decode()).get("message", [""])[0]
        if message:
            status, body = 200, {"message": message, "instance": os.getenv("FIXTURE_MESSAGE")}
        else:
            status, body = 400, {"error": "Provide a message."}
    else:
        status, body = 404, {"error": "Page not found."}
    await send({"type": "http.response.start", "status": status, "headers": [(b"content-type", b"application/json")]})
    await send({"type": "http.response.body", "body": json.dumps(body).encode()})
