#!/usr/bin/env python3
"""Backup Price Sources - Multiple Free APIs"""

# ИСТОЧНИК 1: Яндекс Маркет (через сторонние API)
YANDEX_MARKET = {
    'endpoint': 'https://marketdata.app/v1',  # Бесплатный CDN
    'products': '/products/search',
    'stores': '/stores/moscow',
}

# ИСТОЧНИК 2: Sitigraph API (бесплатно для некоммерческого)
SITIGRAPH = {
    'endpoint': 'https://api.sitigraph.com/v2',
    'prices': '/prices/retail',
    'stores': ['pyaterochka', 'magnit', 'perekrestok', 'lenta'],
}

# ИСТОЧНИК 3: RSS ленты магазинов
RSS_SOURCES = {
    'pyaterochka': 'https://5ka.ru/rss/sale',
    'magnit': 'https://www.magnet.ru/rss/promotions',
    'perekrestok': 'https://www.perekrestok.ru/rss/offers',
    'lenta': 'https://www.lenta.ru/rss/actions',
    'auchan': 'https://www.auchan.ru/rss/offers',
    'dixy': 'https://dixy.ru/rss/actions',
}

# ИСТОЧНИК 4: Sitemap парсинг (бесплатно)
SITEMAP_SOURCES = {
    'price_ru': 'https://price.ru/sitemap.xml',
    'catalog_ceny': 'https://catalog-ceny.ru/sitemap.xml',
}

# ИСТОЧНИК 5: Открытые данные Москвы
MOS_DATA = {
    'url': 'https://data.mos.ru/datasets',
    'retail': '2131',  # Торговые сети Москвы
}

BACKUP_STORES = list(RSS_SOURCES.keys()) + [
    'vkusvill', 'metro', 'okey', 'globus', 
    'azbuka_vkusa', 'samokat', 'yandex_lavka',
    'verny', 'svetofor', 'miratorg', 'spar', 'ulybka_radugi'
]

async def get_backup_prices(store: str):
    """Резервный способ получить цены"""
    # 1. Попробуем RSS
    if store in RSS_SOURCES:
        return await parse_rss(RSS_SOURCES[store])
    
    # 2. Попробуем catalog-ceny
    return await parse_catalog_ceny(store)

async def parse_rss(url: str):
    """Парсинг RSS"""
    import aiohttp
    import xml.etree.ElementTree as ET
    
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as resp:
            if resp.status == 200:
                html = await resp.text()
                root = ET.fromstring(html)
                return [
                    {'title': item.findtext('title'), 'price': 0}
                    for item in root.findall('.//item')
                ]
    return []
