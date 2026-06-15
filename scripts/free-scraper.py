#!/usr/bin/env python3
"""Free FoodRadar Scraper - Using curl for network access"""

import subprocess
import json
import re
import sys

FREE_SOURCES = {
    'pyaterochka': 'https://catalog-ceny.ru/pyaterochka',
    'magnit': 'https://catalog-ceny.ru/magnit',
    'perekrestok': 'https://catalog-ceny.ru/perekrestok',
}

def fetch_page(url: str) -> str:
    """Fetch page using curl"""
    try:
        result = subprocess.run(
            ['curl', '-s', '-A', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', '--max-time', '30', url],
            capture_output=True,
            text=True,
            timeout=60
        )
        return result.stdout
    except Exception as e:
        print(f"Error fetching {url}: {e}", file=sys.stderr)
        return ""

def parse_products(html: str, store: str) -> list:
    """Parse products from HTML"""
    products = []
    
    # Find product-thumb blocks (inside product-layout)
    pattern = r'product-thumb[^>]*>.*?</div>\s*</div>'
    matches = re.findall(pattern, html, re.DOTALL)
    
    for match in matches[:50]:
        # Extract name
        name_match = re.search(r'class="product-name"[^>]*>([^<]+)</a>', match)
        # Extract price
        price_match = re.search(r'class="price[^"]*"[^>]*>([^<]+)</span>', match)
        
        if name_match and price_match:
            name = name_match.group(1).strip()
            price_text = price_match.group(1).strip()
            
            price_num = re.search(r'(\d+[.,]?\d*)', price_text)
            if price_num:
                try:
                    price = float(price_num.group(1).replace(',', '.'))
                    products.append({
                        'name': name,
                        'price': price,
                        'store': store,
                        'in_stock': True,
                    })
                except ValueError:
                    continue
    
    return products

def run_scraper() -> dict:
    """Run scraper for all stores"""
    results = {}
    
    for store_name, url in FREE_SOURCES.items():
        print(f"Fetching {store_name}...", file=sys.stderr)
        html = fetch_page(url)
        if html:
            products = parse_products(html, store_name)
            results[store_name] = products
            print(f"Parsed {len(products)} products from {store_name}", file=sys.stderr)
        else:
            results[store_name] = []
    
    return results

if __name__ == '__main__':
    results = run_scraper()
    total = sum(len(p) for p in results.values())
    print(f"Total: {total} products", file=sys.stderr)
    print(json.dumps(results, ensure_ascii=False, indent=2))