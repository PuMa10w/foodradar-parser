#!/usr/bin/env python3
"""Free FoodRadar Scraper - Working Version"""

import aiohttp
import asyncio
import json
from bs4 import BeautifulSoup
import logging
import re

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Рабочие публичные источники (catalog-ceny.ru)
FREE_SOURCES = {
    'pyaterochka': 'https://catalog-ceny.ru/pyaterochka',
    'magnit': 'https://catalog-ceny.ru/magnit',
    'perekrestok': 'https://catalog-ceny.ru/perekrestok',
}

async def fetch_store_prices(session: aiohttp.ClientSession, url: str, store_name: str, limit: int = 50) -> list:
    """Парсим цены из каталога магазина"""
    try:
        async with session.get(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; FoodRadar/1.0)'}) as resp:
            if resp.status == 200:
                html = await resp.text()
                soup = BeautifulSoup(html, 'lxml')
                products = []
                
                for item in soup.select('.product-thumb')[:limit]:
                    name_elem = item.select_one('.product-name a')
                    price_elem = item.select_one('.price_no_format')
                    
                    if name_elem and price_elem:
                        name = name_elem.get_text(strip=True)
                        price_text = price_elem.get_text(strip=True)
                        
                        price_match = re.search(r'(\d+[.,]?\d*)', price_text)
                        if price_match:
                            try:
                                price = float(price_match.group(1).replace(',', '.'))
                                products.append({
                                    'name': name,
                                    'price': price,
                                    'store': store_name,
                                })
                            except ValueError:
                                continue
                
                return products
    except Exception as e:
        logger.error(f"Error fetching {url}: {e}")
    return []

async def run_scraper() -> dict:
    """Запустить парсер всех магазинов"""
    results = {}
    
    async with aiohttp.ClientSession() as session:
        for store_name, url in FREE_SOURCES.items():
            try:
                products = await fetch_store_prices(session, url, store_name)
                results[store_name] = products
                logger.info(f"Parsed {len(products)} products from {store_name}")
            except Exception as e:
                logger.error(f"Error with {store_name}: {e}")
    
    return results

if __name__ == '__main__':
    results = asyncio.run(run_scraper())
    print(json.dumps(results, ensure_ascii=False, indent=2))