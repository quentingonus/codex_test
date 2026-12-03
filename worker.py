import os
import time
from celery import Celery
from redis import Redis

url = os.environ['DEPLOYNEST_REDIS_URL']
store = Redis.from_url(url, decode_responses=True)
app = Celery('fixture', broker=url, backend=url)
app.conf.update(
    task_default_queue='celery-fixture', task_acks_late=True, task_reject_on_worker_lost=True,
    worker_prefetch_multiplier=1, visibility_timeout=8,
    broker_transport_options={'visibility_timeout': 8},
    result_backend_transport_options={'visibility_timeout': 8},
)

@app.task(name='fixture.celery_echo')
def echo(key, value, interrupt=False):
    attempt = store.incr(f'{key}:attempts')
    if interrupt and attempt == 1:
        time.sleep(120)
    store.set(f'{key}:result', value)
    return value
