#!/usr/bin/env python3
"""FoodRadar Universal Scraper - All 20 Moscow stores"""

import aiohttp
import asyncio
import yaml
from typing import Dict, List
import json
import time

# Все 20 магазинов Москвы
STORES = {
    # Основные сети
    'pyaterochka': {'name': 'Пятёрочка', 'rss': 'https://5ka.ru/rss/sale'},
    'perekrestok': {'name': 'Перекрёсток', 'rss': 'https://perekrestok.ru/rss/promo'},
    'auchan': {'name': 'Ашан', 'rss': 'https://auchan.ru/rss/special'},
    'lenta': {'name': 'Лента', 'rss': 'https://lenta.ru/rss/offers'},
    'magnit': {'name': 'Магнит', 'rss': 'https://magnet.ru/rss/promotions'},
    
    # Региональные
    'vkusvill': {'name': 'ВкусВилл', 'rss': 'https://vkusvill.ru/rss/sale'},
    'metro': {'name': 'Metro', 'rss': 'https://metro-cc.ru/rss/discount'},
    'globus': {'name': 'Globus', 'rss': 'https://globus.ru/rss/action'},
    'okei': {'name': "О'КЕЙ", 'rss': 'https://okeydostavka.ru/rss/promo'},
    'dixy': {'name': 'Дикси', 'rss': 'https://dixy.ru/rss/special'},
    'azbuka_vkusa': {'name': 'Азбука Вкуса', 'rss': 'https://azbukavkusa.ru/rss/action'},
    'samokat': {'name': 'Самокат', 'rss': 'https://dostavka.samokat.ru/rss/offers'},
    'yandex_lavka': {'name': 'Яндекс Лавка', 'rss': 'https://eda.yandex/rss/action'},
    'vernij': {'name': 'Верный', 'rss': 'https://vernij.ru/rss/promo'},
    'svetofor': {'name': 'Светофор', 'rss': 'https://svetofor-online.ru/rss/sale'},
    'miratorg': {'name': 'Мираторг', 'rss': 'https://miratorg.ru/rss/offers'},
    'spar': {'name': 'SPAR', 'rss': 'https://spar.ru/rss/discount'},
    'fixprice': {'name': 'Fix Price', 'rss': 'https://fix-price.ru/rss/promo'},
    'smiling_rainbow': {'name': 'Улыбка Радуги', 'rss': 'https://ulykbr.ru/rss/action'}
}

# catalog-ceny.ru как fallback
CATALOG_CENY_FALLBACK = 'https://catalog-ceny.ru/api/v1'

async def scrape_all_stores(query: str = 'молоко') -> Dict:
    """Собрать данные со всех 20 магазинов"""
    results = {}
    
    async with aiohttp.ClientSession() as session:
        tasks = []
        for store_id, store in STORES.items():
            tasks.append(scrape_store(session, store_id, store, query))
        
        store_results = await asyncio.gather(*tasks, return_exceptions=True)
        
        for i, (store_id, result) in enumerate(zip(STORES.keys(), store_results)):
            if not isinstance(result, Exception):
                results[store_id] = result
            else:
                # Fallback на catalog-ceny.ru
                results[store_id] = await scrape_fallback(session, store_id, query)
    
    return results

async def scrape_store(session: aiohttp.ClientSession, store_id: str, store: dict, query: str) -> List:
    """Спарсить конкретный магазин"""
    try:
        async with session.get(store['rss'], timeout=aiohttp.ClientTimeout(total=10)) as resp:
            if resp.status == 200:
                # RSS парсинг
                text = await resp.text()
                return parse_rss_items(text, store_id)
    except Exception as e:
        print(f"Error {store_id}: {e}")
    
    return []

async def scrape_fallback(session: aiohttp.ClientSession, store_id: str, query: str) -> List:
    """catalog-ceny.ru fallback"""
    try:
        url = f"{CATALOG_CENY_FALLBACK}/{store_id}"
        async with session.get(url, timeout=aiohttp.ClientTimeout(total=10)) as resp:
            if resp.status == 200:
                return await resp.json()
    except:
        pass
    return []

def parse_rss_items(text: str, store_id: str) -> List:
    """Парсинг RSS ленты"""
    import re
    items = []
    
    # Простой парсер RSS
    titles = re.findall(r'<title>(.*?)</title>', text)
    links = re.findall(r'<link>(.*?)</link>', text)
    
    for title in titles[:20]:
        items.append({
            'name': title,
            'store_id': store_id,
            'price': extract_price(title),
            'url': links[0] if links else '',
        })
    
    return items

def extract_price(text: str) -> float:
    """Извлечь цену из текста"""
    import re
    match = re.search(r'(\d+[,.]?\d*)\s*₽', text)
    return float(match.group(1).replace(',', '.')) if match else 0.0
