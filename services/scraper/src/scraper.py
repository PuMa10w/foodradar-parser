#!/usr/bin/env python3
"""FoodRadar Scraper - Production Ready"""

import aiohttp
import asyncio
import logging
from typing import List, Dict
import json

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Реальные endpoints магазинов Москвы
STORES = {
    'pyaterochka': {
        'name': 'Пятёрочка',
        'search_url': 'https://5ka.ru/api/v2/catalog/search',
        'headers': {'User-Agent': 'Mozilla/5.0'},
    },
    'perekrestok': {
        'name': 'Перекрёсток',
        'search_url': 'https://www.perekrestok.ru/api/catalog/search',
        'headers': {'User-Agent': 'Mozilla/5.0'},
    },
    'magnit': {
        'name': 'Магнит',
        'search_url': 'https://magnit.ru/api/v3/search',
        'headers': {},
    },
    'lenta': {
        'name': 'Лента',
        'search_url': 'https://www.lenta.ru/api/v1/search',
        'headers': {},
    },
    'auchan': {
        'name': 'Ашан',
        'search_url': 'https://www.auchan.ru/api/search',
        'headers': {},
    },
}

async def fetch_store(session: aiohttp.ClientSession, store_id: str, query: str) -> List[Dict]:
    """Получить данные из магазина"""
    store = STORES.get(store_id)
    if not store:
        return []

    try:
        async with session.get(
            store['search_url'],
            params={'q': query, 'limit': 10},
            headers=store.get('headers', {}),
            timeout=aiohttp.ClientTimeout(total=15)
        ) as response:
            if response.status == 200:
                data = await response.json()
                products = data.get('products', [])
                return [
                    {
                        'id': p.get('id'),
                        'name': p.get('name'),
                        'price': p.get('price'),
                        'old_price': p.get('old_price'),
                        'discount': p.get('discount'),
                        'store_id': store_id,
                        'store_name': store['name'],
                        'in_stock': p.get('in_stock', True),
                    }
                    for p in products
                ]
    except Exception as e:
        logger.error(f"Error fetching {store_id}: {e}")
    return []

async def scrape_all(query: str) -> List[Dict]:
    """Собрать данные со всех магазинов"""
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_store(session, store_id, query) for store_id in STORES]
        results = await asyncio.gather(*tasks)
        all_products = []
        for store_products in results:
            all_products.extend(store_products)
        return all_products

if __name__ == '__main__':
    results = asyncio.run(scrape_all('молоко'))
    print(json.dumps(results[:5], ensure_ascii=False, indent=2))
