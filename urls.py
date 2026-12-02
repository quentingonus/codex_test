import os

from django.http import JsonResponse
from django.urls import path


def health(request):
    return JsonResponse({"status": "ok"})


def echo(request):
    message = request.GET.get("message")
    if not message:
        return JsonResponse({"error": "Provide a message."}, status=400)
    return JsonResponse({"message": message, "instance": os.getenv("FIXTURE_MESSAGE")})


urlpatterns = [path("health", health), path("api/echo", echo)]
