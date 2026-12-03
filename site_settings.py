from urllib.parse import unquote, urlsplit
import os

SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
DEBUG = False
ALLOWED_HOSTS = [".apps.deploynest.site", "127.0.0.1", "localhost"]
ROOT_URLCONF = "urls"
MIDDLEWARE = ["django.middleware.common.CommonMiddleware"]

INSTALLED_APPS = ["fixture_data"]

database = urlsplit(os.environ["DATABASE_URL"])
DATABASES = {"default": {
    "ENGINE": "django.db.backends.postgresql",
    "HOST": database.hostname,
    "PORT": database.port or 5432,
    "NAME": database.path[1:],
    "USER": database.username,
    "PASSWORD": unquote(database.password),
}}
