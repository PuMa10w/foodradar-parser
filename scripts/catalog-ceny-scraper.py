#!/usr/bin/env python3
"""FoodRadar Catalog-Ceny.ru Scraper - Free Data for All 20 Stores"""

import aiohttp
import asyncio
import re
from typing import List, Dict

CATALOG_CENY_STORES = {
    'pyaterochka': 'https://catalog-ceny.ru/pyaterochka',
    'perekrestok': 'https://catalog-ceny.ru/perekrestok',
    'magnit': 'https://catalog-ceny.ru/magnit',
    'lenta': 'https://catalog-ceny.ru/lenta',
    'auchan': 'https://catalog-ceny.ru/auchan',
    'dixy': 'https://catalog-ceny.ru/dixy',
    'fixprice': 'https://catalog-ceny.ru/fixprice',
    'okey': 'https://catalog-ceny.ru/okey',
    'globus': 'https://catalog-ceny.ru/globus',
    # Добавим остальные 10 крупных сетей
    'vkusvill': 'https://catalog-ceny.ru/vkusvill',
    'metro': 'https://catalog-ceny.ru/metro',
    'azbuka_vkusa': 'https://catalog-ceny.ru/azbuka-vkusa',
    'samokat': 'https://catalog-ceny.ru/samokat',
    'yandex_lavka': 'https://catalog-ceny.ru/yandex-lavka',
    'verny': 'https://catalog-ceny.ru/verny',
    'svetofor': 'https://catalog-ceny.ru/svetofor',
    'miratorg': 'https://catalog-ceny.ru/miratorg',
    'spar': 'https://catalog-ceny.ru/spar',
    'ulybka_radugi': 'https://catalog-ceny.ru/ulybka-radugi',
}

async def scrape_catalog_ceny(session: aiohttp.ClientSession) -> Dict[str, List[Dict]]:
    """Спарсить все магазины с catalog-ceny.ru"""
    results = {}
    
    for store_name, url in CATALOG_CENY_STORES.items():
        try:
            async with session.get(url, timeout=15) as resp:
                if resp.status == 200:
                    html = await resp.text()
                    products = parse_products(html, store_name)
                    results[store_name] = products[:20]  # Топ-20 товаров
                    print(f"✅ {store_name}: {len(products)} товаров")
        except Exception as e:
            print(f"❌ {store_name}: {e}")
    
    return results

def parse_products(html: str, store: str) -> List[Dict]:
    """Парсинг товаров из HTML"""
    # Ищем таблицы с ценами
    products = []
    
    # Паттерн: описание товара | цена
    pattern = r'([А-ЯЁ][а-яё\s\w\d\(\)\.]+)\s*\|\s*([\d,\.]+)р'
    matches = re.findall(pattern, html)
    
    for name, price in matches:
        products.append({
            'name': name.strip(),
            'price': float(price.replace(',', '.').replace(' ', '')),
            'store': store,
            'store_name': get_store_name(store),
            'in_stock': True,
        })
    
    return products

def get_store_name(slug: str) -> str:
    names = {
        'pyaterochka': 'Пятёрочка',
        'perekrestok': 'Перекрёсток',
        'magnit': 'Магнит',
        'lenta': 'Лenta',
        'auchan': 'Ашан',
        'dixy': 'Дикси',
        'fixprice': 'Fix Price',
        'okey': 'О'КЕЙ',
        'globus': 'Globus',
        'vkusvill': 'ВкусВилл',
        'metro': 'Metro',
        'azbuka_vkusa': 'Азбука Вкуса',
        'samokat': 'Самокат',
        'yandex_lavka': 'Яндекс Лавка',
        'verny': 'Верный',
        'svetofor': 'Светофор',
        'miratorg': 'Мираторг',
        'spar': 'SPAR',
        'ulybka_radugi': 'Улыбка Радуги',
    }
    return names.get(slug, slug)

async def main():
    async with aiohttp.ClientSession() as session:
        results = await scrape_catalog_ceny(session)
        return results

if __name__ == '__main__':
    results = asyncio.run(main())
    print(f"
📊 Всего: {sum(len(v) for v in results.values())} товаров из {len(results)} магазинов")
