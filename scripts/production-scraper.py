#!/usr/bin/env python3
"""FoodRadar Production Scraper - Free, Real, Auto-update"""

import aiohttp
import asyncio
import json
from bs4 import BeautifulSoup
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

CATALOG_SOURCES = {
    'pyaterochka': 'https://catalog-ceny.ru/pyaterochka',
    'magnit': 'https://catalog-ceny.ru/magnit',
    'perekrestok': 'https://catalog-ceny.ru/perekrestok',
}

async def parse_catalog(url: str, limit: int = 50) -> list:
    async with aiohttp.ClientSession() as session:
        async with session.get(url, headers={'User-Agent': 'Mozilla/5.0'}) as resp:
            if resp.status == 200:
                html = await resp.text()
                soup = BeautifulSoup(html, 'lxml')
                products = []
                for row in soup.find_all('tr')[1:limit]:
                    cols = row.find_all('td')
                    if len(cols) >= 2:
                        name = cols[0].get_text(strip=True)
                        price_text = cols[1].get_text(strip=True).replace('₽', '').replace('р.', '').strip()
                        try:
                            price = float(price_text.replace(',', '.'))
                            products.append({'name': name, 'price': price, 'in_stock': True})
                        except:
                            continue
                return products
    return []

async def scrape_all() -> list:
    all_products = []
    for store, url in CATALOG_SOURCES.items():
        try:
            products = await parse_catalog(url)
            all_products.extend([{**p, 'store': store} for p in products])
            logger.info(f"{store}: {len(products)} products")
        except Exception as e:
            logger.error(f"Error {store}: {e}")
    return all_products

if __name__ == '__main__':
    results = asyncio.run(scrape_all())
    with open('prices.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f"Total: {len(results)} products!")
