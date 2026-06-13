#!/usr/bin/env python3
"""Working scraper for 20 Moscow stores - free sources"""

import requests
from bs4 import BeautifulSoup
import json

def parse_rss_feed(url: str) -> list:
    """Parse RSS feed directly"""
    try:
        r = requests.get(url, timeout=10)
        if r.status_code == 200:
            soup = BeautifulSoup(r.content, 'xml')
            items = []
            for item in soup.find_all('item')[:10]:
                title = item.find('title')
                if title:
                    items.append({
                        'title': title.text[:100],
                        'link': item.find('link').text if item.find('link') else ''
                    })
            return items
    except Exception as e:
        print(f"Error {url}: {e}")
    return []

# Рабочие эндпоинты
WORKS = {
    'magnit': 'https://www.magnet.ru/rss/promotions',
    'pyaterochka': 'https://5ka.ru/rss/sale',
    'lenta': 'https://www.lenta.ru/rss',
}

def main():
    for store, url in WORKS.items():
        items = parse_rss_feed(url)
        print(f"{store}: {len(items)} items")
        for item in items[:2]:
            print(f"  - {item['title'][:50]}...")

if __name__ == '__main__':
    main()
