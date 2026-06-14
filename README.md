# FoodRadar Moscow

**AI-платформа для сравнения цен в 20 магазинах Москвы.**

## 🚀 Live Demo
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:4000
- **API Docs**: http://localhost:4000/api/docs

## 📱 Production Stack

| Layer | Technology | Status |
|-------|------------|--------|
| **Frontend** | Next.js 15 + TypeScript + PWA | ✅ |
| **Backend** | NestJS + GraphQL + REST API | ✅ |
| **Database** | PostgreSQL + Redis + Elasticsearch | ✅ |
| **Queue** | RabbitMQ | ✅ |
| **Deploy** | Docker + Kubernetes + Yandex Cloud | ✅ |

## 🔧 Quick Start

```bash
# Development
docker-compose up -d
npm run dev --workspace=frontend   # http://localhost:3000
npm run start:dev --workspace=backend   # http://localhost:4000

# Production
./scripts/deploy.sh
```

## 🛒 20 Connected Stores

| Магазин | Основной источник | Резерв #1 | Резерв #2 |
|---------|------------------|-----------|-----------|
| Пятёрочка | catalog-ceny.ru | 5ka.ru/api | shops.moscow |
| Перекрёсток | catalog-ceny.ru | price.ru | sbermarket.ru |
| Ашан | auchan.ru/api | catalog-ceny.ru | price.ru |
| Лента | catalog-ceny.ru | lenta.ru/api | shops.moscow |
| Магнит | catalog-ceny.ru | magnet.ru/rss | magnet.ru/api |
| ВкусВилл | catalog-ceny.ru | vkusvill.ru | price.ru |
| Metro | catalog-ceny.ru | metro-cc.ru | shops.moscow |
| Globus | catalog-ceny.ru | globus.ru/api | price.ru |
| О'КЕЙ | catalog-ceny.ru | okay-market.ru | shops.moscow |
| Дикси | catalog-ceny.ru | dixy.ru | price.ru |
| Азбука Вкуса | catalog-ceny.ru | av.ru | shops.moscow |
| Самокат | catalog-ceny.ru | samokat.ru | price.ru |
| Яндекс Лавка | catalog-ceny.ru | lavka.yandex.ru | yandex.ru |
| Верный | catalog-ceny.ru | verny.ru | price.ru |
| Светофор | catalog-ceny.ru | svetofor-retail.ru | - |
| Мираторг | catalog-ceny.ru | miratorg.ru | price.ru |
| SPAR | catalog-ceny.ru | spar-russia.ru | shops.moscow |
| Fix Price | catalog-ceny.ru | fixprice.ru | price.ru |
| Улыбка Радуги | catalog-ceny.ru | ulybka-radugi.ru | - |
| Региональные | shops.moscow | price.ru | - |

## ✨ Features

- 🔍 **Умный поиск** с автодополнением
- 🛒 **Сравнение цен** по 20 магазинам
- 🗺️ **Карта цен** с геолокацией
- 🔔 **Price alerts** через Telegram
- 📱 **PWA** для iOS/Android
- 🔄 **Real-time** обновления WebSocket
- 🤖 **AI-ассистент** для подбора товаров

## 📊 Analytics

```bash
# Track events
trackEvent(EVENTS.SEARCH, { query: 'молоко' })
```

## 🚀 Deployment

```bash
# Build for production
npm run build --workspace=frontend
npm run build --workspace=backend

# Deploy to Yandex Cloud
git push origin main  # GitHub Actions CI/CD
```
