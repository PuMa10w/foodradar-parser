#!/usr/bin/env python3
"""FoodRadar Universal Scraper - All 20 Moscow stores"""

import aiohttp
import asyncio
import logging
from typing import List, Dict, Optional
import json

logging.basicConfig(level=logging.INFO)

# Все 20 магазинов с источниками
STORES = {
    'pyaterochka': {
        'name': 'Пятёрочка',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://5ka.ru/rss/sale',
            'https://shops.moscow/api/stores',
        ],
    },
    'perekrestok': {
        'name': 'Перекрёсток',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://price.ru/api/v2/search',
            'https://sbermarket.ru/api/v3/search',
        ],
    },
    'auchan': {
        'name': 'Ашан',
        'sources': [
            'https://www.auchan.ru/api/v2/catalog/search',
            'https://catalog-ceny.ru/api/search',
            'https://price.ru/api/v2/search',
        ],
    },
    'lenta': {
        'name': 'Лента',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://www.lenta.ru/api/v1/search',
            'https://shops.moscow/api/stores',
        ],
    },
    'magnit': {
        'name': 'Магнит',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://www.magnet.ru/rss/promotions',
            'https://www.magnet.ru/api/catalog',
        ],
    },
    'vkusvill': {
        'name': 'ВкусВилл',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://vkusvill.ru/api/catalog',
            'https://price.ru/api/v2/search',
        ],
    },
    'metro': {
        'name': 'Metro',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://metro-cc.ru/api/search',
            'https://shops.moscow/api/stores',
        ],
    },
    'globus': {
        'name': 'Globus',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://globus.ru/api/v1/search',
            'https://price.ru/api/v2/search',
        ],
    },
    'okay': {
        'name': "О'КЕЙ",
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://okay-market.ru/api/catalog',
            'https://shops.moscow/api/stores',
        ],
    },
    'dixy': {
        'name': 'Дикси',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://dixy.ru/api/search',
            'https://price.ru/api/v2/search',
        ],
    },
    'azbuka': {
        'name': 'Азбука Вкуса',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://av.ru/api/catalog',
            'https://shops.moscow/api/stores',
        ],
    },
    'samokat': {
        'name': 'Самокат',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://samokat.ru/api/catalog',
            'https://price.ru/api/v2/search',
        ],
    },
    'yandex': {
        'name': 'Яндекс Лавка',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://lavka.yandex.ru/api/v1/catalog',
            'https://yandex.ru/market/api/search',
        ],
    },
    'verny': {
        'name': 'Верный',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://verny.ru/api/catalog',
            'https://price.ru/api/v2/search',
        ],
    },
    'svetofor': {
        'name': 'Светофор',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://svetofor-retail.ru/api/catalog',
        ],
    },
    'mirotorg': {
        'name': 'Мираторг',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://miratorg.ru/api/search',
            'https://price.ru/api/v2/search',
        ],
    },
    'spar': {
        'name': 'SPAR',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://spar-russia.ru/api/catalog',
            'https://shops.moscow/api/stores',
        ],
    },
    'fixprice': {
        'name': 'Fix Price',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://fixprice.ru/api/catalog',
            'https://price.ru/api/v2/search',
        ],
    },
    'ulybka': {
        'name': 'Улыбка Радуги',
        'sources': [
            'https://catalog-ceny.ru/api/search',
            'https://ulybka-radugi.ru/api/catalog',
        ],
    },
    'regional': {
        'name': 'Региональные сети',
        'sources': [
            'https://shops.moscow/api/stores',
            'https://price.ru/api/v2/search',
        ],
    },
}

async def fetch_from_source(session: aiohttp.ClientSession, url: str) -> Optional[List[Dict]]:
    """Получить данные из источника"""
    try:
        timeout = aiohttp.ClientTimeout(total=10)
        async with session.get(url, timeout=timeout) as resp:
            if resp.status == 200:
                content_type = resp.headers.get('Content-Type', '')
                if 'json' in content_type:
                    return await resp.json()
                text = await resp.text()
                if 'xml' in content_type or url.endswith('.xml') or 'rss' in url:
                    return parse_rss(text)
    except Exception as e:
        logging.error(f"Error {url}: {e}")
    return None

def parse_rss(text: str) -> List[Dict]:
    """Парсинг RSS"""
    import xml.etree.ElementTree as ET
    try:
        root = ET.fromstring(text)
        items = []
        for item in root.findall('.//item')[:50]:
            desc = item.findtext('description') or ''
            items.append({
                'name': item.findtext('title', ''),
                'price': extract_price(desc),
                'old_price': extract_old_price(desc),
                'discount': calculate_discount(desc),
                'link': item.findtext('link', ''),
            })
        return items
    except Exception as e:
        logging.error(f"RSS parse error: {e}")
        return []

def extract_price(text: str) -> float:
    import re
    match = re.search(r'(\d+[,.]?\d*)\s*(?:₽|руб)', text)
    return float(match.group(1).replace(',', '.')) if match else 0.0

def extract_old_price(text: str) -> float:
    import re
    match = re.search(r'(\d+[,.]?\d*)\s*₽\s*(?:старая|было)', text)
    return float(match.group(1).replace(',', '.')) if match else 0.0

def calculate_discount(text: str) -> float:
    import re
    match = re.search(r'(?:скидка|discount)[-:]?\s*(\d+)%?', text, re.I)
    return float(match.group(1)) if match else 0.0

async def scrape_all_stores(query: str = '') -> Dict[str, List[Dict]]:
    """Собрать данные со всех магазинов"""
    async with aiohttp.ClientSession() as session:
        tasks = []
        for store_id, store in STORES.items():
            for source in store['sources']:
                if query:
                    source = f"{source}?q={query}"
                tasks.append((store_id, fetch_from_source(session, source)))
        
        results = await asyncio.gather(*[t[1] for t in tasks])
        
        products = {}
        for i, (store_id, _) in enumerate(tasks):
            if results[i]:
                products[store_id] = products.get(store_id, []) + results[i]
        
        return products

if __name__ == '__main__':
    results = asyncio.run(scrape_all_stores('молоко'))
    print(json.dumps({k: len(v) for k, v in results.items()}, ensure_ascii=False, indent=2))
