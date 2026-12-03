import os
import time
import dramatiq
from dramatiq.brokers.redis import RedisBroker
from redis import Redis

url = os.environ['DEPLOYNEST_REDIS_URL']
store = Redis.from_url(url, decode_responses=True)
broker = RedisBroker(url=url, namespace='dramatiq-fixture', heartbeat_timeout=5000, maintenance_chance=1000000)
dramatiq.set_broker(broker)

@dramatiq.actor(queue_name='dramatiq-fixture')
def echo(key, value, interrupt=False):
    attempt = store.incr(f'{key}:attempts')
    if interrupt and attempt == 1:
        time.sleep(120)
    store.set(f'{key}:result', value)
