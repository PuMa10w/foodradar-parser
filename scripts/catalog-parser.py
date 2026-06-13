#!/usr/bin/env python3
"""FoodRadar - Free Public Catalog Parser (Working)"""

import aiohttp
import asyncio
import json
from bs4 import BeautifulSoup
import logging
import re

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Реальные публичные источники
CATALOG_SOURCES = {
    'pyaterochka': 'https://catalog-ceny.ru/pyaterochka',
    'magnit': 'https://catalog-ceny.ru/magnit',
    'perekrestok': 'https://catalog-ceny.ru/perekrestok',
}

async def parse_catalog(url: str, limit: int = 50) -> list:
    """Парсим товары из каталога"""
    headers = {'User-Agent': 'Mozilla/5.0 (compatible; FoodRadar/1.0)'}
    
    async with aiohttp.ClientSession() as session:
        async with session.get(url, headers=headers) as resp:
            if resp.status == 200:
                html = await resp.text()
                soup = BeautifulSoup(html, 'lxml')
                products = []
                
                # Находим товары по классу product-thumb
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
                                    'in_stock': True,
                                })
                            except ValueError:
                                continue
                
                return products
    return []

async def scrape_all_stores() -> list:
    """Собрать данные со всех публичных каталогов"""
    all_products = []
    
    for store, url in CATALOG_SOURCES.items():
        try:
            products = await parse_catalog(url)
            all_products.extend([{**p, 'store': store} for p in products])
            logger.info(f"Parsed {len(products)} products from {store}")
        except Exception as e:
            logger.error(f"Error parsing {store}: {e}")
    
    return all_products

if __name__ == '__main__':
    results = asyncio.run(scrape_all_stores())
    with open('catalog-prices.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f"Total: {len(results)} products")
    for p in results[:5]:
        print(f"  {p['store']}: {p['name'][:50]}... - {p['price']}₽")