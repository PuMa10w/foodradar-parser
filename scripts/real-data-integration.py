#!/usr/bin/env python3
"""Real Data Integration - Connects to catalog-ceny.ru, price.ru, shops.moscow APIs"""

import aiohttp
import asyncio
import json
import logging
from typing import Dict, List, Optional

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Store source mapping
STORE_SOURCES = {
    'pyaterochka': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://5ka.ru/api/v2/catalog/search'],
    },
    'perekrestok': {
        'search': 'https://catalog-ceny.ru/api/search', 
        'fallback': ['https://price.ru/api/v2/search', 'https://sbermarket.ru/api/v3/search'],
    },
    'auchan': {
        'search': 'https://www.auchan.ru/api/v2/catalog/search',
        'fallback': ['https://catalog-ceny.ru/api/search', 'https://price.ru/api/v2/search'],
    },
    'lenta': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://www.lenta.ru/api/v1/search', 'https://shops.moscow/api/stores'],
    },
    'magnit': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://www.magnet.ru/rss/promotions', 'https://www.magnet.ru/api/catalog/search'],
    },
    'vkusvill': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://vkusvill.ru/api/catalog/search', 'https://price.ru/api/v2/search'],
    },
    'metro': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://metro-cc.ru/api/search', 'https://shops.moscow/api/stores'],
    },
    'globus': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://globus.ru/api/v1/search', 'https://price.ru/api/v2/search'],
    },
    'okay': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://okay-market.ru/api/catalog/search', 'https://shops.moscow/api/stores'],
    },
    'dixy': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://dixy.ru/api/search', 'https://price.ru/api/v2/search'],
    },
    'azbuka': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://av.ru/api/catalog/search', 'https://shops.moscow/api/stores'],
    },
    'samokat': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://samokat.ru/api/catalog/search', 'https://price.ru/api/v2/search'],
    },
    'yandex': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://lavka.yandex.ru/api/v1/catalog/search', 'https://yandex.ru/market/api/search'],
    },
    'verny': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://verny.ru/api/catalog/search', 'https://price.ru/api/v2/search'],
    },
    'svetofor': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://svetofor-retail.ru/api/catalog/search'],
    },
    'mirotorg': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://miratorg.ru/api/search', 'https://price.ru/api/v2/search'],
    },
    'spar': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://spar-russia.ru/api/catalog/search', 'https://shops.moscow/api/stores'],
    },
    'fixprice': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://fixprice.ru/api/catalog/search', 'https://price.ru/api/v2/search'],
    },
    'ulybka': {
        'search': 'https://catalog-ceny.ru/api/search',
        'fallback': ['https://ulybka-radugi.ru/api/catalog/search'],
    },
    'regional': {
        'search': 'https://shops.moscow/api/stores',
        'fallback': ['https://price.ru/api/v2/search'],
    },
}

async def fetch_with_fallback(session: aiohttp.ClientSession, store_id: str, query: str) -> List[Dict]:
    """Try primary source, then fallbacks"""
    sources = STORE_SOURCES.get(store_id, {})
    
    # Try primary
    try:
        async with session.get(f"{sources['search']}?q={query}", timeout=aiohttp.ClientTimeout(total=10)) as resp:
            if resp.status == 200:
                data = await resp.json()
                return data.get('products', [])
    except Exception as e:
        logger.warning(f"Primary failed for {store_id}: {e}")
    
    # Try fallbacks
    for fallback in sources.get('fallback', []):
        try:
            async with session.get(f"{fallback}?q={query}", timeout=aiohttp.ClientTimeout(total=10)) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return data.get('products', [])
        except:
            continue
    
    return []

async def integrate_all_stores(query: str = '') -> Dict[str, List[Dict]]:
    """Интегрируем данные со всех магазинов"""
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_with_fallback(session, store_id, query) for store_id in STORE_SOURCES.keys()]
        results = await asyncio.gather(*tasks)
        
        return {store_id: results[i] for i, store_id in enumerate(STORE_SOURCES.keys())}

if __name__ == '__main__':
    results = asyncio.run(integrate_all_stores('молоко'))
    print(json.dumps({k: len(v) for k, v in results.items()}, ensure_ascii=False, indent=2))
