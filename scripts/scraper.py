#!/usr/bin/env python3
"""FoodRadar Moscow - Price Scraper MVP"""

import asyncio
import aiohttp
from typing import List

STORES = [
    {"name": "Пятёрочка", "slug": "pyaterochka", "api_url": "https://5ka.ru/api/v2/catalog/search"},
    {"name": "Перекрёсток", "slug": "perekrestok", "api_url": "https://www.perekrestok.ru/api/catalog/search"},
    {"name": "Магнит", "slug": "magnit", "api_url": "https://magnit.ru/api/v3/search"},
    {"name": "Лента", "slug": "lenta", "api_url": "https://www.lenta.ru/api/v1/search"},
    {"name": "Ашан", "slug": "ashan", "api_url": "https://www.auchan.ru/api/search"},
]

async def search_product(session: aiohttp.ClientSession, store: dict, query: str) -> List[dict]:
    try:
        async with session.get(
            store["api_url"],
            params={"q": query, "limit": 20},
            timeout=aiohttp.ClientTimeout(total=10)
        ) as response:
            if response.status == 200:
                data = await response.json()
                return data.get("products", [])
    except Exception as e:
        print(f"Error scraping {store['name']}: {e}")
    return []

async def scrape_all_stores(query: str) -> List[dict]:
    results = []
    async with aiohttp.ClientSession() as session:
        tasks = [search_product(session, store, query) for store in STORES]
        store_results = await asyncio.gather(*tasks)
        for store, products in zip(STORES, store_results):
            for p in products:
                results.append({**p, "store_id": store["slug"], "store_name": store["name"]})
    return results

if __name__ == "__main__":
    query = "молоко"
    results = asyncio.run(scrape_all_stores(query))
    import json
    print(json.dumps(results, ensure_ascii=False, indent=2))