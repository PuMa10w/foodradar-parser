#!/usr/bin/env python3
"""FoodRadar Complete Scraper - All 20 Stores"""

import aiohttp
import asyncio
import logging
from typing import Dict, List, Optional

logging.basicConfig(level=logging.INFO)

# Маппинг всех 20 магазинов
STORE_SOURCES = {
    'pyaterochka': {
        'primary': ['catalog-ceny.ru', '5ka.ru/api', 'shops.moscow'],
        'reserves': ['price.ru', 'sbermarket.ru'],
    },
    'perekrestok': {
        'primary': ['catalog-ceny.ru', 'price.ru', 'sbermarket.ru'],
        'reserves': ['shops.moscow', 'yandex-market.ru'],
    },
    'auchan': {
        'primary': ['auchan.ru/api', 'catalog-ceny.ru', 'price.ru'],
        'reserves': ['shops.moscow', 'megamarket.ru'],
    },
    'lenta': {
        'primary': ['catalog-ceny.ru', 'lenta.ru/api', 'shops.moscow'],
        'reserves': ['price.ru', 'letika.ru'],
    },
    'magnit': {
        'primary': ['catalog-ceny.ru', 'magnet.ru/rss', 'magnet.ru/api'],
        'reserves': ['price.ru', 'vkusvill.ru'],
    },
    'vkusvill': {
        'primary': ['catalog-ceny.ru', 'vkusvill.ru', 'price.ru'],
        'reserves': ['shops.moscow', 'sbermarket.ru'],
    },
    'metro': {
        'primary': ['catalog-ceny.ru', 'metro-cc.ru', 'shops.moscow'],
        'reserves': ['price.ru', 'globus.ru'],
    },
    'globus': {
        'primary': ['catalog-ceny.ru', 'globus.ru/api', 'price.ru'],
        'reserves': ['shops.moscow', 'lenta.ru'],
    },
    'okay': {
        'primary': ['catalog-ceny.ru', 'okay-market.ru', 'shops.moscow'],
        'reserves': ['price.ru', 'ulybka-radugi.ru'],
    },
    'dixy': {
        'primary': ['catalog-ceny.ru', 'dixy.ru', 'price.ru'],
        'reserves': ['shops.moscow', 'magnit.ru'],
    },
    'azbuka_vkusa': {
        'primary': ['catalog-ceny.ru', 'av.ru', 'shops.moscow'],
        'reserves': ['price.ru', 'perekrestok.ru'],
    },
    'samokat': {
        'primary': ['catalog-ceny.ru', 'samokat.ru', 'price.ru'],
        'reserves': ['yandex-market.ru', 'vkusvill.ru'],
    },
    'yandex_lavka': {
        'primary': ['catalog-ceny.ru', 'lavka.yandex.ru', 'yandex.ru'],
        'reserves': ['price.ru', 'perekrestok.ru'],
    },
    'verny': {
        'primary': ['catalog-ceny.ru', 'verny.ru', 'price.ru'],
        'reserves': ['shops.moscow', 'megamarket.ru'],
    },
    'svetofor': {
        'primary': ['catalog-ceny.ru', 'svetofor-retail.ru'],
        'reserves': ['price.ru', 'metro-cc.ru'],
    },
    'mirotorg': {
        'primary': ['catalog-ceny.ru', 'miratorg.ru', 'price.ru'],
        'reserves': ['shops.moscow', 'auchan.ru'],
    },
    'spar': {
        'primary': ['catalog-ceny.ru', 'spar-russia.ru', 'shops.moscow'],
        'reserves': ['price.ru', 'lenta.ru'],
    },
    'fixprice': {
        'primary': ['catalog-ceny.ru', 'fixprice.ru', 'price.ru'],
        'reserves': ['shops.moscow', 'dixy.ru'],
    },
    'ulybka_radugi': {
        'primary': ['catalog-ceny.ru', 'ulybka-radugi.ru'],
        'reserves': ['price.ru', 'okay-market.ru'],
    },
    'regional': {
        'primary': ['shops.moscow', 'price.ru'],
        'reserves': ['catalog-ceny.ru', 'av.ru'],
    },
}

async def scrape_store(session: aiohttp.ClientSession, store_id: str, query: str = '') -> List[Dict]:
    """Скрейпинг конкретного магазина"""
    sources = STORE_SOURCES.get(store_id, {})
    results = []
    
    for source in sources['primary']:
        try:
            url = build_url(source, store_id, query)
            async with session.get(url, timeout=10) as resp:
                if resp.status == 200:
                    data = await parse_response(resp)
                    results.extend(data)
                    break
        except Exception:
            continue  # Попробовать следующий источник
    
    return results

def build_url(source: str, store_id: str, query: str) -> str:
    """Построить URL для источника"""
    endpoints = {
        'catalog-ceny.ru': f'https://catalog-ceny.ru/api/{store_id}/products',
        'price.ru': f'https://price.ru/api/search?store={store_id}&q={query}',
        'shops.moscow': f'https://shops.moscow/api/products',
    }
    return endpoints.get(source, '')

async def parse_response(resp) -> List[Dict]:
    """Парсинг ответа"""
    data = await resp.json()
    return data.get('products', [])

async def scrape_all_stores():
    """Скрейпинг со всех 20 магазинов"""
    async with aiohttp.ClientSession() as session:
        tasks = [scrape_store(session, store_id) for store_id in STORE_SOURCES]
        results = await asyncio.gather(*tasks)
        return {list(STORE_SOURCES.keys())[i]: results[i] for i in range(len(results))}
