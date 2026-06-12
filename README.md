# FoodRadar Moscow

Единая платформа сравнения цен и AI-мониторинга продуктов в крупнейших продуктовых сетях Москвы.

## Архитектура

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │────▶│  Frontend   │────▶│  Backend    │
│(Telegram)   │     │  Next.js 15  │     │  NestJS     │
└─────────────┘     └─────────────┘     └─────────────┘
                           │                    │
                           ▼                    ▼
                    ┌─────────────┐     ┌─────────────┐
                    │   Nginx     │     │  Services   │
                    └─────────────┘     │ • Products  │
                                        │ • Prices    │
                                        │ • Cart      │
                                        │ • AI        │
                                        └─────────────┘
                                            │      │
                        ┌───────────────────┘      │
                        ▼                            ▼
              ┌─────────────┐              ┌─────────────┐
              │ PostgreSQL  │              │  RabbitMQ   │
              └─────────────┘              └─────────────┘
```

## Технологический стек

### Frontend
- Next.js 15 + TypeScript
- Tailwind CSS + Shadcn UI
- React Query + Zustand
- Framer Motion + ECharts

### Backend
- NestJS + GraphQL
- TypeORM + PostgreSQL
- Redis + Elasticsearch
- RabbitMQ

## Быстрый старт

```bash
# 1. Клонировать репозиторий
git clone <repo-url>
cd FoodRadar

# 2. Запустить инфраструктуру
docker-compose up -d

# 3. Установить зависимости
npm install

# 4. Запустить фронтенд
npm run dev --workspace=frontend
```

## Сервисы

| Сервис | Описание | Порт |
|--------|----------|------|
| Frontend | Next.js приложение | 3000 |
| Backend | NestJS GraphQL API | 4000 |
| PostgreSQL | База данных | 5432 |
| Redis | Кеш | 6379 |
| Elasticsearch | Поиск | 9200 |
| RabbitMQ | Очереди | 5672 |

## MVP Функции

- [x] Поиск товаров
- [x] Сравнение цен
- [x] История цен
- [ ] Умная корзина
- [ ] Telegram-бот
- [ ] AI-прогноз цен

## Roadmap

| Версия | Срок | Функции |
|--------|------|---------|
| MVP | 2-3 месяца | 5 магазинов, поиск, сравнение |
| 2.0 | 4-6 месяцев | 20 магазинов, карта, Telegram-бот |
| 3.0 | 6-12 месяцев | Персональные агенты, прогнозирование |
