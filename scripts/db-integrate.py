#!/usr/bin/env python3
"""FoodRadar DB Integration - Save to PostgreSQL"""

import asyncio
import asyncpg
import os
from datetime import datetime

DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://foodradar:***@localhost:5432/foodradar')

async def save_to_db(products):
    """Save products to PostgreSQL"""
    conn = await asyncpg.connect(DATABASE_URL)
    
    for product in products:
        await conn.execute("""
            INSERT INTO products (name, store_id, price, in_stock, created_at)
            VALUES ($1, $2, $3, $4, $5)
            ON CONFLICT (external_id) DO UPDATE
            SET price = $3, in_stock = $4
        """, product['name'], product['store'], product['price'], product['in_stock'], datetime.now())
    
    await conn.close()
    print(f"Saved {len(products)} products")

# Запуск: asyncio.run(save_to_db(results))
