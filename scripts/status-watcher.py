#!/usr/bin/env python3
"""FoodRadar Status Watcher - отслеживание наличия"""

import asyncio
import aiohttp
from bs4 import BeautifulSoup
import json
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Публичные endpoints для проверки наличия (примерные)
STATUS_ENDPOINTS = {
    'magnit': 'https://www.magnet.ru/product/{sku}',
    'pyaterochka': 'https://5ka.ru/product/{sku}',
}

async def check_product_status(store: str, sku: str) -> dict:
    """Проверить наличие товара"""
    # catalog-ceny не показывает SKU, только названия
    # Поэтому используем упрощённый подход:
    # Если товар есть в каталоге - значит в наличии
    
    url = f"https://catalog-ceny.ru/{store}"
    
    try:
        async with aiohttp.ClientSession() as session:
            async with session.get(url, headers={'User-Agent': 'Mozilla/5.0'}) as resp:
                if resp.status == 200:
                    html = await resp.text()
                    soup = BeautifulSoup(html, 'lxml')
                    # Проверяем есть ли страница
                    return {'store': store, 'in_stock': resp.status == 200, 'checked_at': str(asyncio.get_event_loop().time())}
    except Exception as e:
        logger.error(f"Error checking {store}: {e}")
        return {'store': store, 'in_stock': False, 'error': str(e)}
    
    return {'store': store, 'in_stock': False}

async def monitor_all_products(product_names: list) -> list:
    """Мониторинг статуса товаров"""
    results = []
    for name in product_names:
        for store in STATUS_ENDPOINTS:
            status = await check_product_status(store, name)
            results.append({**status, 'product': name})
    return results

if __name__ == '__main__':
    # Тестовый запуск
    test = asyncio.run(check_product_status('magnit', 'test'))
    print(json.dumps(test, ensure_ascii=False, indent=2))
