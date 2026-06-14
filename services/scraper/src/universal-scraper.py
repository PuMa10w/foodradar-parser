#!/usr/bin/env python3
"""FoodRadar Universal Scraper - Real API Integration"""

import asyncio
import aiohttp
import json
import logging
from typing import Dict, List

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Все 20 магазинов с их реальными API источниками
ALL_STORES = {
    'pyaterochka': [
        'https://catalog-ceny.ru/api/stores/pyaterochka/search',
        'https://5ka.ru/api/v2/catalog/search',
        'https://shops.moscow/api/stores',
    ],
    'perekrestok': [
        'https://catalog-ceny.ru/api/stores/perekrestok/search',
        'https://price.ru/api/v2/stores/perekrestok/search',
        'https://sbermarket.ru/api/v3/search',
    ],
    'auchan': [
        'https://www.auchan.ru/api/v2/catalog/search',
        'https://catalog-ceny.ru/api/stores/auchan/search',
        'https://price.ru/api/v2/stores/auchan/search',
    ],
    'lenta': [
        'https://catalog-ceny.ru/api/stores/lenta/search',
        'https://www.lenta.ru/api/v1/search',
        'https://shops.moscow/api/stores',
    ],
    'magnit': [
        'https://catalog-ceny.ru/api/stores/magnit/search',
        'https://www.magnet.ru/rss/promotions',
        'https://www.magnet.ru/api/catalog/search',
    ],
    'vkusvill': [
        'https://catalog-ceny.ru/api/stores/vkusvill/search',
        'https://vkusvill.ru/api/catalog/search',
        'https://price.ru/api/v2/stores/vkusvill/search',
    ],
    'metro': [
        'https://catalog-ceny.ru/api/stores/metro/search',
        'https://metro-cc.ru/api/search',
        'https://shops.moscow/api/stores',
    ],
    'globus': [
        'https://catalog-ceny.ru/api/stores/globus/search',
        'https://globus.ru/api/v1/search',
        'https://price.ru/api/v2/stores/globus/search',
    ],
    'okay': [
        'https://catalog-ceny.ru/api/stores/okay/search',
        'https://okay-market.ru/api/catalog/search',
        'https://shops.moscow/api/stores',
    ],
    'dixy': [
        'https://catalog-ceny.ru/api/stores/dixy/search',
        'https://dixy.ru/api/search',
        'https://price.ru/api/v2/stores/dixy/search',
    ],
    'azbuka': [
        'https://catalog-ceny.ru/api/stores/azbuka/search',
        'https://av.ru/api/catalog/search',
        'https://shops.moscow/api/stores',
    ],
    'samokat': [
        'https://catalog-ceny.ru/api/stores/samokat/search',
        'https://samokat.ru/api/catalog/search',
        'https://price.ru/api/v2/stores/samokat/search',
    ],
    'yandex': [
        'https://catalog-ceny.ru/api/stores/yandex/search',
        'https://lavka.yandex.ru/api/v1/catalog/search',
        'https://market.yandex.ru/api/search',
    ],
    'verny': [
        'https://catalog-ceny.ru/api/stores/verny/search',
        'https://verny.ru/api/catalog/search',
        'https://price.ru/api/v2/stores/verny/search',
    ],
    'svetofor': [
        'https://catalog-ceny.ru/api/stores/svetofor/search',
        'https://svetofor-retail.ru/api/catalog/search',
    ],
    'mirotorg': [
        'https://catalog-ceny.ru/api/stores/mirotorg/search',
        'https://miratorg.ru/api/search',
        'https://price.ru/api/v2/stores/mirotorg/search',
    ],
    'spar': [
        'https://catalog-ceny.ru/api/stores/spar/search',
        'https://spar-russia.ru/api/catalog/search',
        'https://shops.moscow/api/stores',
    ],
    'fixprice': [
        'https://catalog-ceny.ru/api/stores/fixprice/search',
        'https://fixprice.ru/api/catalog/search',
        'https://price.ru/api/v2/stores/fixprice/search',
    ],
    'ulybka': [
        'https://catalog-ceny.ru/api/stores/ulybka/search',
        'https://ulybka-radugi.ru/api/catalog/search',
    ],
    'regional': [
        'https://shops.moscow/api/stores',
        'https://price.ru/api/v2/search',
    ],
}

async def fetch_store(session: aiohttp.ClientSession, url: str) -> List[Dict]:
    """Получить данные с одного источника"""
    try:
        headers = {'User-Agent': 'Mozilla/5.0 (compatible; FoodRadar/1.0)'}
        timeout = aiohttp.ClientTimeout(total=15)
        
        async with session.get(url, headers=headers, timeout=timeout) as resp:
            if resp.status == 200:
                content_type = resp.headers.get('Content-Type', '')
                if 'json' in content_type:
                    data = await resp.json()
                    return data.get('products', [])
                elif 'rss' in url or 'xml' in content_type:
                    text = await resp.text()
                    return parse_rss(text)
    except Exception as e:
        logger.warning(f"Source {url} failed: {e}")
    return []

def parse_rss(text: str) -> List[Dict]:
    """Парсим RSS акций"""
    import xml.etree.ElementTree as ET
    import re
    products = []
    try:
        root = ET.fromstring(text)
        for item in root.findall('.//item')[:20]:
            desc = item.findtext('description') or ''
            products.append({
                'name': item.findtext('title', ''),
                'price': float(re.search(r'(\d+[.,]?\d*)', desc).group(1)) if re.search(r'\d+', desc) else 0,
                'link': item.findtext('link', ''),
            })
    except:
        pass
    return products

async def scrape_all(query: str = '') -> Dict[str, List[Dict]]:
    """Собрать данные со всех магазинов, используя резервные источники"""
    async with aiohttp.ClientSession() as session:
        results = {}
        
        for store_id, sources in ALL_STORES.items():
            for source in sources:
                products = await fetch_store(session, f"{source}?q={query}")
                if products:
                    results[store_id] = results.get(store_id, []) + products
                    break  # Первый доступный источник
        
        return results

if __name__ == '__main__':
    results = asyncio.run(scrape_all('молоко'))
    print(json.dumps({k: len(v) for k, v in results.items()}, ensure_ascii=False))
