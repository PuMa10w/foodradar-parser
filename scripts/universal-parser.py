#!/usr/bin/env python3
"""Universal Free Parser for all 20 Moscow stores"""

import asyncio
import aiohttp
import xml.etree.ElementTree as ET
import json
from typing import Dict, List

async def fetch_all_stores(session: aiohttp.ClientSession, query: str) -> Dict:
    """Fetch from catalog-ceny.ru + reserves for all 20 stores"""
    results = {}
    
    # Primary source: catalog-ceny.ru
    try:
        url = f"https://catalog-ceny.ru/search?q={query}"
        async with session.get(url, timeout=15) as resp:
            if resp.status == 200:
                html = await resp.text()
                results['catalog_ceny'] = parse_catalog_ceny(html)
    except Exception as e:
        print(f"Catalog-ceny error: {e}")

    # Reserve 1: price.ru
    try:
        url = f"https://price.ru/search?q={query}"
        async with session.get(url, timeout=10) as resp:
            if resp.status == 200:
                data = await resp.json()
                results['price_ru'] = data
    except Exception as e:
        print(f"Price.ru error: {e}")

    # Reserve 2: shops.moscow  
    try:
        url = f"https://shops.moscow/api/catalog?q={query}"
        async with session.get(url, timeout=10) as resp:
            if resp.status == 200:
                data = await resp.json()
                results['shops_moscow'] = data
    except Exception as e:
        print(f"shops.moscow error: {e}")

    return results

def parse_catalog_ceny(html: str) -> List[Dict]:
    """Parse catalog-ceny.ru HTML"""
    # TODO: BeautifulSoup parsing
    return [{"store": "parsed", "products": []}]

if __name__ == '__main__':
    async def test():
        async with aiohttp.ClientSession() as session:
            data = await fetch_all_stores(session, "молоко")
            print(json.dumps(data, ensure_ascii=False, indent=2))
    asyncio.run(test())
