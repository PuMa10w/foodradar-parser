#!/usr/bin/env python3
"""Telegram Bot для FoodRadar Moscow"""

import os
from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

TOKEN = os.getenv("TELEGRAM_BOT_TOKEN", "YOUR_TOKEN_HERE")

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /start"""
    await update.message.reply_text(
        "👋 Привет! Я FoodRadar Bot.

"
        "Я помогу найти самые выгодные цены в продуктовых магазинах Москвы.

"
        "Примеры запросов:
"
        "• молоко
"
        "• курица до 250 руб
"
        "• сравнить яйца"
    )

async def search_product(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Поиск товара"""
    query = update.message.text
    
    # TODO: подключить реальный API
    results = [
        {"store": "Пятёрочка", "price": 89.9, "discount": 10},
        {"store": "Магнит", "price": 85.9, "discount": 15},
    ]

    keyboard = [
        [InlineKeyboardButton(f"🛒 {r['store']} - {r['price']}₽", callback_data=f"add_{i}")]
        for i, r in enumerate(results)
    ]

    await update.message.reply_text(
        f"🔍 Результаты по запросу '{query}':",
        reply_markup=InlineKeyboardMarkup(keyboard)
    )

async def handle_callback(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Обработка кнопок"""
    query = update.callback_query
    await query.answer()

async def main():
    """Запуск бота"""
    app = Application.builder().token(TOKEN).build()

    app.add_handler(CommandHandler("start", start))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, search_product))
    app.add_handler(MessageHandler(filters.StatusUpdate, handle_callback))

    logger.info("Telegram bot started")
    await app.run_polling()

if __name__ == "__main__":
    import asyncio
    asyncio.run(main())
