#!/usr/bin/env python3
"""Real API Integrator - Подключение к реальным API магазинов"""

import asyncio
import aiohttp
import json
import logging
from typing import List, Dict, Optional
from datetime import datetime

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class RealAPIClient:
    def __init__(self):
        self.session = aiohttp.ClientSession()
        self.cache = {}
        
    async def __aenter__(self):
        return self
        
    async def __aexit__(self, exc_type, exc, tb):
        await self.session.close()

    # Catalog-ceny.ru - основной агрегатор (публичный API)
    async def fetch_catalog_ceny(self, query: str, store_id: str) -> List[Dict]:
        """catalog-ceny.ru API - бесплатный агрегатор цен"""
        try:
            url = f"https://catalog-ceny.ru/api/v1/search"
            async with self.session.get(url, params={'q': query, 'store': store_id}) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return self._normalize_products(data.get('products', []))
        except Exception as e:
            logger.warning(f"catalog-ceny error: {e}")
        return []

    # Шопсы Москвы - геолокация и справочник
    async def fetch_shops_moscow(self) -> List[Dict]:
        """shops.moscow API - информация о магазинах"""
        try:
            url = "https://shops.moscow/api/v1/stores"
            async with self.session.get(url) as resp:
                if resp.status == 200:
                    return await resp.json()
        except Exception as e:
            logger.warning(f"shops.moscow error: {e}")
        return []

    # Price.ru - второй агрегатор
    async def fetch_price_ru(self, query: str, store_id: str) -> List[Dict]:
        """price.ru API - резервный источник"""
        try:
            url = f"https://price.ru/api/v2/search"
            async with self.session.get(url, params={'q': query, 'store': store_id}) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return self._normalize_products(data.get('items', []))
        except Exception as e:
            logger.warning(f"price.ru error: {e}")
        return []

    # Ашан - прямой API
    async def fetch_auchan(self, query: str) -> List[Dict]:
        """auchan.ru прямой API"""
        try:
            url = "https://www.auchan.ru/api/v2/catalog/search"
            async with self.session.get(url, params={'search': query}) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return self._normalize_products(data.get('products', []))
        except Exception as e:
            logger.warning(f"auchan error: {e}")
        return []

    # Пятёрочка - RSS
    async def fetch_pyaterochka_rss(self) -> List[Dict]:
        """5ka.ru RSS акции"""
        try:
            url = "https://5ka.ru/rss/sale"
            async with self.session.get(url) as resp:
                if resp.status == 200:
                    text = await resp.text()
                    return self._parse_rss(text)
        except Exception as e:
            logger.warning(f"5ka RSS error: {e}")
        return []

    def _normalize_products(self, items: List[Dict]) -> List[Dict]:
        """Нормализация ответов от разных API"""
        normalized = []
        for item in items[:20]:
            normalized.append({
                'id': item.get('id') or item.get('product_id'),
                'name': item.get('name') or item.get('title'),
                'price': item.get('price') or item.get('cost') or 0,
                'old_price': item.get('old_price'),
                'discount': item.get('discount'),
                'image': item.get('image') or item.get('photo'),
                'in_stock': item.get('available', True),
                'store_id': item.get('store_id'),
                'updated_at': datetime.now().isoformat(),
            })
        return normalized

    def _parse_rss(self, text: str) -> List[Dict]:
        """Парсинг RSS лент"""
        import xml.etree.ElementTree as ET
        import re
        products = []
        try:
            root = ET.fromstring(text)
            for item in root.findall('.//item')[:20]:
                desc = item.findtext('description') or ''
                match = re.search(r'(\d+[.,]?\d*)\s*руб', desc)
                products.append({
                    'name': item.findtext('title', ''),
                    'price': float(match.group(1).replace(',', '.')) if match else 0,
                    'link': item.findtext('link', ''),
                })
        except Exception as e:
            logger.error(f"RSS parse error: {e}")
        return products

# Тестируем реальное подключение
async def test_real_apis():
    async with RealAPIClient() as client:
        # Тест: получаем цены на молоко
        results = await client.fetch_catalog_ceny('молоко', '')
        print(f"Catalog-ceny results: {len(results)} products")
        
        # Тест: список магазинов
        stores = await client.fetch_shops_moscow()
        print(f"Shops Moscow: {len(stores)} stores")

if __name__ == '__main__':
    asyncio.run(test_real_apis())
