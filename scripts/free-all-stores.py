#!/usr/bin/env python3
"""FoodRadar - Бесплатные источники для 20 магазинов"""

import aiohttp
import asyncio
import json
from typing import Dict, List

# 20 магазинов с бесплатными источниками
STORE_SOURCES = {
    # Публичные API/Endpoints
    'pyaterochka': {
        'rss': 'https://www.perekrestok.ru/rss/promotions',
        'sitemap': 'https://5ka.ru/sitemap.xml',
    },
    'perekrestok': {
        'telegram': 'https://t.me/sbermarket',
        'sitemap': 'https://www.perekrestok.ru/sitemap.xml',
    },
    'auchan': {
        'telegram': 'https://t.me/Auchan_Info_bot',
    },
    'lenta': {
        'rss': 'https://www.lenta.ru/rss',
        'telegram': 'https://t.me/lenta_news',
    },
    'magnit': {
        'rss': 'https://www.magnet.ru/rss/promotions',
        'telegram': 'https://t.me/magnit_market',
    },
    'vkusvill': {
        'telegram': 'https://t.me/vkusvill',
    },
    'metro': {
        'telegram': 'https://t.me/metro_cash',
    },
    'globus': {
        'telegram': 'https://t.me/globus_guru',
    },
    'okay': {
        'telegram': 'https://t.me/okay_retail',
    },
    'dixy': {
        'telegram': 'https://t.me/dixy_official',
    },
    'azbukavkusa': {
        'telegram': 'https://t.me/azbukavkusa',
    },
    'samokat': {
        'telegram': 'https://t.me/samokat_express',
    },
    'yandex_lavka': {
        'telegram': 'https://t.me/yandex_lavka',
    },
    'vernij': {
        'telegram': 'https://t.me/vernij_market',
    },
    'svetofor': {
        'telegram': 'https://t.me/svetofor_market',
    },
    'mirotorg': {
        'telegram': 'https://t.me/mirotorg',
    },
    'spar': {
        'telegram': 'https://t.me/spar_russia',
    },
    'fixprice': {
        'sitemap': 'https://fix-price.com/sitemap.xml',
    },
    'ulybka_radugi': {
        'telegram': 'https://t.me/raduga_market',
    },
    'karusel': {
        'telegram': 'https://t.me/karusel_market',
    },
}

# Яндекс Маркет как общий источник
YANDEX_MARKET_ENDPOINT = 'https://api.market.yandex.ru/v2'

async def fetch_telegram_channel(session: aiohttp.ClientSession, channel: str) -> List[Dict]:
    """Парсим Telegram каналы через RSS (некоторые доступны)"""
    try:
        # Некоторые каналы доступны через tg.i2030.com
        url = f"https://rsshub.app/telegram/channel/{channel.replace('https://t.me/', '')}"
        async with session.get(url, timeout=10) as resp:
            if resp.status == 200:
                return await resp.json()
    except: pass
    return []

async def fetch_rss(session: aiohttp.ClientSession, url: str) -> List[Dict]:
    """Парсим RSS ленты"""
    try:
        async with session.get(url, timeout=10) as resp:
            if resp.status == 200:
                text = await resp.text()
                return parse_rss_items(text)
    except: pass
    return []

def parse_rss_items(text: str) -> List[Dict]:
    import re
    items = []
    # Простой парсер RSS
    titles = re.findall(r'<title><![CDATA?([^]]+)')
    for t in titles[:20]:
        if '₽' in t or 'руб' in t:
            items.append({'title': t, 'source': 'rss'})
    return items

async def collect_all():
    """Собираем данные со всех магазинов"""
    async with aiohttp.ClientSession() as session:
        results = {}
        
        for store, sources in STORE_SOURCES.items():
            tasks = []
            if 'rss' in sources:
                tasks.append(fetch_rss(session, sources['rss']))
            if 'telegram' in sources:
                tasks.append(fetch_telegram_channel(session, sources['telegram']))
            
            if tasks:
                data = await asyncio.gather(*tasks)
                results[store] = [item for sublist in data for item in sublist]
        
        return results

if __name__ == '__main__':
    results = asyncio.run(collect_all())
    print(json.dumps({k: len(v) for k, v in results.items()}, ensure_ascii=False))
