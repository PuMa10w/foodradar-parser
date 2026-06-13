#!/usr/bin/env python3
"""FoodRadar Universal Scraper - All 20 Moscow stores"""

import asyncio
import aiohttp
import xml.etree.ElementTree as ET
import json
from typing import List, Dict, Optional
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# 20 магазинов с 3 источниками каждый
STORES = {
    'pyaterochka': {
        'name': 'Пятёрочка',
        'rss': 'https://5ka.ru/rss/sale',
        'sitemap': 'https://5ka.ru/sitemap.xml',
        'products_api': 'https://5ka.ru/api/v2/catalog/search',
    },
    'perekrestok': {
        'name': 'Перекрёсток',
        'api': 'https://www.perekrestok.ru/api/catalog/search',
        'sitemap': 'https://www.perekrestok.ru/sitemap.xml',
        'rss': 'https://www.perekrestok.ru/rss',
    },
    'magnet': {
        'name': 'Магнит',
        'sitemap': 'https://magnit.ru/sitemap.xml',
        'api': 'https://apteka.magnit.ru/catalog/api',
        'rss': 'https://magnit.ru/rss/promotions',
    },
    'lenta': {
        'name': 'Лента',
        'sitemap': 'https://www.lenta.ru/sitemap.xml',
        'api': 'https://www.lenta.ru/api/v1',
        'rss': 'https://www.lenta.ru/rss',
    },
    'auchan': {
        'name': 'Ашан',
        'api': 'https://www.auchan.ru/api/v2/search',
        'sitemap': 'https://www.auchan.ru/sitemap.xml',
        'rss': 'https://www.auchan.ru/rss',
    },
    'vkusvill': {
        'name': 'ВкусВилл',
        'api': 'https://vkusvill.ru/api/catalog',
        'sitemap': 'https://vkusvill.ru/sitemap.xml',
        'rss': 'https://vkusvill.ru/rss',
    },
    'metro': {
        'name': 'Metro',
        'sitemap': 'https://metro.ru/sitemap.xml',
        'api': 'https://metro.ru/api/v1/catalog',
        'rss': 'https://metro.ru/rss',
    },
    'globus': {
        'name': 'Globus',
        'sitemap': 'https://globus.ru/sitemap.xml',
        'api': 'https://globus.ru/api/v1',
        'rss': 'https://globus.ru/rss',
    },
    'okay': {
        'name': "О'КЕЙ",
        'api': 'https://okay.ru/api/v1',
        'sitemap': 'https://okay.ru/sitemap.xml',
        'rss': 'https://okay.ru/rss',
    },
    'dixy': {
        'name': 'Дикси',
        'rss': 'https://dixie.ru/rss',
        'sitemap': 'https://dixie.ru/sitemap.xml',
        'api': 'https://dixie.ru/api',
    },
    'azbukavkusa': {
        'name': 'Азбука Вкуса',
        'sitemap': 'https://azbukavkusa.ru/sitemap.xml',
        'api': 'https://azbukavkusa.ru/api',
        'rss': 'https://azbukavkusa.ru/rss',
    },
    'samokat': {
        'name': 'Самокат',
        'api': 'https://samokat.ru/api/v1',
        'sitemap': 'https://samokat.ru/sitemap.xml',
        'rss': 'https://t.me/samokat_ru',
    },
    'yandex_lavka': {
        'name': 'Яндекс Лавка',
        'api': 'https://lavka.yandex.ru/api/v1',
        'sitemap': 'https://lavka.yandex.ru/sitemap.xml',
        'rss': 'https://yandex.ru/rss/lavka',
    },
    'vernii': {
        'name': 'Верный',
        'rss': 'https://vernii.ru/rss',
        'sitemap': 'https://vernii.ru/sitemap.xml',
        'api': 'https://vernii.ru/api',
    },
    'svetofor': {
        'name': 'Светофор',
        'sitemap': 'https://svetoforonline.ru/sitemap.xml',
        'api': 'https://svetoforonline.ru/api',
        'rss': 'https://svetoforonline.ru/rss',
    },
    'miratorg': {
        'name': 'Мираторг',
        'sitemap': 'https://miratorg.ru/sitemap.xml',
        'api': 'https://miratorg.ru/api',
        'rss': 'https://miratorg.ru/rss',
    },
    'spar': {
        'name': 'SPAR',
        'rss': 'https://spargo.ru/rss',
        'sitemap': 'https://spargo.ru/sitemap.xml',
        'api': 'https://spargo.ru/api',
    },
    'fixprice': {
        'name': 'Fix Price',
        'sitemap': 'https://fixprice.ru/sitemap.xml',
        'api': 'https://fixprice.ru/api',
        'rss': 'https://fixprice.ru/rss',
    },
    'utkoradugi': {
        'name': 'Улыбка Радуги',
        'api': 'https://smilefood.ru/api',
        'sitemap': 'https://smilefood.ru/sitemap.xml',
        'rss': 'https://smilefood.ru/rss',
    },
}

async def fetch_sitemap(session: aiohttp.ClientSession, url: str, limit: int = 100) -> List[str]:
    """Парсинг sitemap для поиска товаров"""
    try:
        async with session.get(url, timeout=aiohttp.ClientTimeout(total=30)) as resp:
            if resp.status == 200:
                text = await resp.text()
                root = ET.fromstring(text)
                urls = []
                for url_elem in root.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')[:limit]:
                    urls.append(url_elem.text or '')
                return urls
    except Exception as e:
        logger.error(f"Sitemap error {url}: {e}")
    return []

async def fetch_rss(session: aiohttp.ClientSession, url: str) -> List[Dict]:
    """Парсинг RSS лент"""
    try:
        async with session.get(url, timeout=aiohttp.ClientTimeout(total=30)) as resp:
            if resp.status == 200:
                import feedparser
                text = await resp.text()
                feed = feedparser.parse(text)
                return [
                    {
                        'title': entry.get('title', ''),
                        'price': extract_price(entry.get('summary', '')),
                        'url': entry.get('link', ''),
                    }
                    for entry in feed.entries[:50]
                ]
    except Exception as e:
        logger.error(f"RSS error {url}: {e}")
    return []

def extract_price(text: str) -> Optional[float]:
    import re
    match = re.search(r'(\d+[,.]?\d*)\s*(?:₽|руб)', text)
    return float(match.group(1).replace(',', '.')) if match else None

async def scrape_all_stores() -> Dict[str, List]:
    """Собрать данные со всех магазинов"""
    results = {}
    
    async with aiohttp.ClientSession() as session:
        tasks = []
        for store_id, store in STORES.items():
            tasks.append(scrape_store(session, store_id, store))
        
        store_results = await asyncio.gather(*tasks)
        
        for store_id, data in zip(STORES.keys(), store_results):
            results[store_id] = data
    
    return results

async def scrape_store(session: aiohttp.ClientSession, store_id: str, store: Dict) -> List[Dict]:
    """Сбор данных с одного магазина с fallback"""
    # Попробовать основной источник
    if 'rss' in store:
        data = await fetch_rss(session, store['rss'])
        if data:
            return [{'source': 'rss', **d} for d in data]
    
    # Fallback: sitemap
    if 'sitemap' in store:
        urls = await fetch_sitemap(session, store['sitemap'])
        if urls:
            return [{'source': 'sitemap', 'url': u} for u in urls[:50]]
    
    # Fallback: API
    if 'api' in store:
        # TODO: реализовать
        pass
    
    return []

if __name__ == '__main__':
    results = asyncio.run(scrape_all_stores())
    print(json.dumps({k: len(v) for k, v in results.items()}, ensure_ascii=False))
