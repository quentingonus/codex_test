import hmac
import os

from django.http import JsonResponse
from django.urls import path

from fixture_data.models import Note


def health(request):
    Note.objects.exists()
    return JsonResponse({"status": "ok"})


def note(request):
    token = os.environ.get("FIXTURE_PROBE_TOKEN")
    header = request.headers.get("Authorization", "")
    if not token or not hmac.compare_digest(header.encode(), f"Bearer {token}".encode()):
        return JsonResponse({"error": "Unauthorized"}, status=401)
    if request.method == "POST":
        record, _ = Note.objects.update_or_create(pk=1, defaults={"message": "Django persisted fixture"})
    elif request.method == "GET":
        record = Note.objects.get(pk=1)
    else:
        return JsonResponse({"error": "Method not allowed"}, status=405)
    return JsonResponse({"message": record.message})


urlpatterns = [path("health", health), path("api/note", note)]
