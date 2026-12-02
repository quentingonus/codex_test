import os
from pathlib import Path

from django.core.wsgi import get_wsgi_application
from whitenoise import WhiteNoise

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "site_settings")
app = WhiteNoise(get_wsgi_application(), root=Path(__file__).parent / "static", prefix="static/")
