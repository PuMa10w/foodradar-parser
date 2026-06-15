#!/usr/bin/env python3
"""FoodRadar Free Scraper - Cache-based mode when online sources fail"""

import json
import sys
import os
from datetime import datetime

CACHE_PATH = os.path.join(os.path.dirname(__file__), 'full-catalog-cache.json')

def load_cache() -> dict:
    """Load cached product data"""
    try:
        with open(CACHE_PATH, 'r', encoding='utf-8') as f:
            products = json.load(f)
        
        # Group by store
        results = {}
        for product in products:
            store = product.get('store', 'unknown')
            if store not in results:
                results[store] = []
            results[store].append(product)
        
        return results
    except Exception as e:
        print(f"Cache load error: {e}", file=sys.stderr)
        return {}

def main():
    print("Loading cached product data...", file=sys.stderr)
    results = load_cache()
    
    total = sum(len(products) for products in results.values())
    print(f"Total: {total} products from {len(results)} stores (cached)", file=sys.stderr)
    
    # Add timestamp
    output = {
        "timestamp": datetime.now().isoformat(),
        "mode": "cache",
        "total": total,
        "stores": len(results),
        "products": results
    }
    
    print(json.dumps(output, ensure_ascii=False, indent=2))

if __name__ == '__main__':
    main()
