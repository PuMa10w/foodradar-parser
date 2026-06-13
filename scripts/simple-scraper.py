#!/usr/bin/env python3
"""Simple scraper - no external deps"""

import urllib.request
import xml.etree.ElementTree as ET
import json

def parse_rss(url: str) -> list:
    try:
        with urllib.request.urlopen(url, timeout=10) as response:
            text = response.read().decode('utf-8')
            root = ET.fromstring(text)
            items = []
            for item in root.findall('.//item')[:10]:
                title_elem = item.find('title')
                if title_elem is not None:
                    items.append({'title': title_elem.text or '', 'store': url.split('/')[2]})
            return items
    except Exception as e:
        return []

# Тестовые RSS (некоторые могут работать)
test_urls = [
    'https://www.magnet.ru/rss/promotions',
    'https://5ka.ru/rss/sale',
]

all_data = []
for url in test_urls:
    data = parse_rss(url)
    all_data.extend(data)
    print(f"{url}: {len(data)} items")

print(f"Total: {len(all_data)} items")
