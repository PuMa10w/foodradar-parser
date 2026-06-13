# services/scraper/update-service.py
import asyncio
from aiocron import crontab
from free-scraper import fetch_free_data

# Обновлять каждые 15 минут
@crontab("*/15 * * * *")
async def update_prices_job():
    async with aiohttp.ClientSession() as session:
        data = await fetch_free_data(session)
        # Сохранить в PostgreSQL
        await save_to_db(data)
        logger.info(f"Updated prices: {len(data)} items")

async def save_to_db(data):
    # TODO: подключить PostgreSQL
    pass
