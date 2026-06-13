#!/usr/bin/env python3
"""FoodRadar Intelligent Scraper - Automatic Fallback Chain"""

import asyncio
import aiohttp
import json
import os
from typing import List, Dict, Optional

# Путь к локальному кэшу
LOCAL_CACHE_PATH = os.path.join(os.path.dirname(__file__), 'catalog-prices.json')

# 20 магазинов с множеством источников
ALL_STORES = {
    'pyaterochka': {
        'name': 'Пятёрочка',
        'sources': [
            {'type': 'rss', 'url': 'https://5ka.ru/rss/sale'},
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/pyaterochka'},
            {'type': 'sitemap', 'url': 'https://5ka.ru/sitemap.xml'},
        ]
    },
    'perekrestok': {
        'name': 'Перекрёсток',
        'sources': [
            {'type': 'rss', 'url': 'https://www.perekrestok.ru/rss/offers'},
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/perekrestok'},
        ]
    },
    'magnit': {
        'name': 'Магнит',
        'sources': [
            {'type': 'rss', 'url': 'https://www.magnet.ru/rss/promotions'},
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/magnit'},
            {'type': 'public_api', 'url': 'https://magnit.ru/api/v3/offers'},
        ]
    },
    'lenta': {
        'name': 'Лента',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/lenta'},
            {'type': 'rss', 'url': 'https://www.lenta.ru/rss/actions'},
        ]
    },
    'auchan': {
        'name': 'Ашан',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/auchan'},
            {'type': 'public_api', 'url': 'https://www.auchan.ru/api/v2/catalog'},
        ]
    },
    'dixy': {
        'name': 'Дикси',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/dixy'},
            {'type': 'rss', 'url': 'https://dixy.ru/rss/actions'},
        ]
    },
    'fixprice': {
        'name': 'Fix Price',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/fixprice'},
        ]
    },
    'vkusvill': {
        'name': 'ВкусВилл',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/vkusvill'},
        ]
    },
    'metro': {
        'name': 'Metro',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/metro'},
        ]
    },
    'okey': {
            'name': "О'КЕЙ",
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/okey'},
        ]
    },
    'globus': {
        'name': 'Globus',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/globus'},
        ]
    },
    'azbuka_vkusa': {
        'name': 'Азбука Вкуса',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/azbuka-vkusa'},
        ]
    },
    'samokat': {
        'name': 'Самокат',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/samokat'},
        ]
    },
    'yandex_lavka': {
        'name': 'Яндекс Лавка',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/yandex-lavka'},
        ]
    },
    'verny': {
        'name': 'Верный',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/verny'},
        ]
    },
    'svetofor': {
        'name': 'Светофор',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/svetofor'},
        ]
    },
    'miratorg': {
        'name': 'Мираторг',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/miratorg'},
        ]
    },
    'spar': {
        'name': 'SPAR',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/spar'},
        ]
    },
    'ulybka_radugi': {
        'name': 'Улыбка Радуги',
        'sources': [
            {'type': 'catalog_ceny', 'url': 'https://catalog-ceny.ru/ulybka-radugi'},
        ]
    },
}

async def fetch_with_fallback(session: aiohttp.ClientSession, store_id: str) -> tuple[Optional[List[Dict]], str]:
    """Автоматически пробуем все источники, потом fallback к кэшу"""
    store = ALL_STORES[store_id]
    
    for source in store['sources']:
        try:
            if source['type'] == 'catalog_ceny':
                products = await parse_catalog_ceny(session, source['url'])
                if products:
                    return products, 'online'
            elif source['type'] == 'rss':
                products = await parse_rss(session, source['url'])
                if products:
                    return products, 'online'
            elif source['type'] == 'public_api':
                # TODO: реализовать
                pass
        except Exception as e:
            print(f"⚠️ {store_id} source failed: {e}")
            continue
    
    # Fallback: локальный кэш
    cached_products = load_local_cache(store_id)
    if cached_products:
        return cached_products, 'fallback'
    
    return None, 'unavailable'

async def parse_catalog_ceny(session: aiohttp.ClientSession, url: str) -> List[Dict]:
    """Парсинг с catalog-ceny"""
    import re
    async with session.get(url, timeout=aiohttp.ClientTimeout(total=10)) as resp:
        if resp.status == 200:
            html = await resp.text()
            # Парсим таблицу товаров | цены
            pattern = r'([А-ЯЁ][^|]+)\s*\|\s*([\d,\.\s]+)р'
            matches = re.findall(pattern, html)
            return [
                {'name': name.strip(), 'price': float(p.replace(',', '.').replace(' ', ''))}
                for name, p in matches
            ]
    return []

    def load_local_cache(store_id: str) -> Optional[List[Dict]]:
        """Загрузка данных из локального кэша"""
        try:
            if os.path.exists(LOCAL_CACHE_PATH):
                with open(LOCAL_CACHE_PATH, 'r', encoding='utf-8') as f:
                    all_products = json.load(f)
                    # Фильтруем по магазину
                    store_products = [p for p in all_products if p.get('store') == store_id]
                    return store_products
        except Exception as e:
            print(f"⚠️ Cache load error for {store_id}: {e}")
        return None

    async def parse_rss(session: aiohttp.ClientSession, url: str) -> List[Dict]:
    """Парсинг RSS"""
    import xml.etree.ElementTree as ET
    async with session.get(url, timeout=aiohttp.ClientTimeout(total=10)) as resp:
        if resp.status == 200:
            html = await resp.text()
            root = ET.fromstring(html)
            return [
                {'name': item.findtext('title'), 'price': 0}
                for item in root.findall('.//item')[:20]
            ]
    return []

async def update_all_stores():
    """Обновить данные всех магазинов"""
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_with_fallback(session, store_id) for store_id in ALL_STORES]
        results = await asyncio.gather(*tasks)
        
        for store_id, products in zip(ALL_STORES.keys(), results):
            if products:
                # Сохраняем в Redis
                print(f"✅ {ALL_STORES[store_id]['name']}: {len(products)} товаров")
            else:
                print(f"❌ {store_id}: все источники недоступны")

if __name__ == '__main__':
    asyncio.run(update_all_stores())
