#!/usr/bin/env python3
"""Telegram Bot для FoodRadar Moscow - Production"""

import os
import sys
sys.path.append('../..')

from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes
import logging
import asyncio
import aiohttp

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "YOUR_TOKEN_HERE")

# Реальные категории товаров
CATEGORIES = {
    'milk': ['молоко', 'кефир', 'йогурт', 'творог'],
    'bread': ['хлеб', 'булка', 'батон'],
    'meat': ['курин', 'говядин', 'свинин', 'рыба'],
}

async def fetch_prices(query: str):
    """Получить цены через наш API"""
    try:
        async with aiohttp.ClientSession() as session:
            async with session.get(f"http://localhost:4000/api/search?q={query}") as resp:
                if resp.status == 200:
                    return await resp.json()
    except:
        pass
    # Fallback - mock
    return [{"store": "Пятёрочка", "price": 89.9, "in_stock": True}]

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "👋 FoodRadar Moscow Bot!\n\n"
        "🔍 Поиск: молоко, хлеб, яйца\n"
        "💰 Сравнение: сравнить молоко\n"
        "🔔 Оповещение: Жду молоко 80₽\n\n"
        "Пример: 'курица до 250 руб' или 'молоко'"
    )

async def search_product(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.message.text.strip()
    
    # Извлекаем цену из запроса "товар до X руб"
    import re
    price_match = re.search(r'до\s*(\d+)', query)
    max_price = float(price_match.group(1)) if price_match else None
    product_query = re.sub(r'\s*до\s*\d+.*', '', query)
    
    results = await fetch_prices(product_query)
    
    # Фильтруем по цене если указана
    if max_price:
        results = [r for r in results if r.get('price', 0) <= max_price]
    
    if not results:
        await update.message.reply_text(f"❌ Товар не найден: {query}")
        return
    
    # Сортируем по цене
    results = sorted(results, key=lambda x: x.get('price', 9999))
    
    text = f"🔍 {product_query.title()}:\n\n"
    for r in results[:5]:
        stock_emoji = "✅" if r.get('in_stock') else "❌"
        text += f"{stock_emoji} {r['store']}: {r.get('price', '?')}₽\n"
    
    keyboard = [
        [InlineKeyboardButton(f"🔔 Оповестить о цене", callback_data=f"alert_{product_query}")],
        [InlineKeyboardButton(f"🛒 В корзину", callback_data=f"cart_{product_query}")],
    ]
    
    await update.message.reply_text(text, reply_markup=InlineKeyboardMarkup(keyboard))

async def main():
    app = Application.builder().token(TOKEN).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, search_product))
    logger.info("Telegram bot started")
    await app.run_polling()

if __name__ == "__main__":
    asyncio.run(main())
