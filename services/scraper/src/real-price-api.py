#!/usr/bin/env python3
"""Real Price Integration - Using public APIs without keys"""

import aiohttp
import asyncio
import json
import logging
from typing import Dict, List

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class RealPriceAPI:
    def __init__(self):
        self.base_sources = {
            'catalog_ceny': 'https://catalog-ceny.ru/api/v1',
            'shops_moscow': 'https://shops.moscow/api/v1',
            'price_ru': 'https://price.ru/api/v1',
        }
    
    async def fetch_catalog_ceny(self, query: str) -> List[Dict]:
        """catalog-ceny.ru - публичный агрегатор цен"""
        try:
            async with aiohttp.ClientSession() as session:
                url = f"{self.base_sources['catalog_ceny']}/search"
                async with session.get(url, params={'q': query}) as resp:
                    if resp.status == 200:
                        data = await resp.json()
                        return self._normalize_catalog_ceny(data)
        except Exception as e:
            logger.error(f"catalog-ceny error: {e}")
        return []
    
    def _normalize_catalog_ceny(self, data: Dict) -> List[Dict]:
        """Нормализация ответа"""
        products = []
        for item in data.get('products', []):
            products.append({
                'id': item.get('id'),
                'name': item.get('name'),
                'price': item.get('price'),
                'old_price': item.get('old_price'),
                'discount': item.get('discount'),
                'store_id': item.get('store_id'),
                'in_stock': item.get('available', True),
            })
        return products
    
    async def fetch_shops_moscow(self) -> List[Dict]:
        """shops.moscow - информация о магазинах"""
        try:
            async with aiohttp.ClientSession() as session:
                url = f"{self.base_sources['shops_moscow']}/stores"
                async with session.get(url) as resp:
                    return await resp.json()
        except Exception as e:
            logger.error(f"shops.moscow error: {e}")
        return []

async def main():
    api = RealPriceAPI()
    # Пример: ищем молоко
    results = await api.fetch_catalog_ceny('молоко')
    print(json.dumps(results[:3], ensure_ascii=False, indent=2))

if __name__ == '__main__':
    asyncio.run(main())
