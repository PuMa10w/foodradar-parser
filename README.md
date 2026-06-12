# FoodRadar Moscow

Единая платформа сравнения цен и AI-мониторинга продуктов в крупнейших продуктовых сетях Москвы.

## Технологический стек

### Frontend
- Next.js 15
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Query
- Zustand
- Framer Motion
- ECharts

### Backend
- NestJS
- GraphQL
- REST API

### Базы данных
- PostgreSQL (основная)
- Elasticsearch (поиск)
- Redis (кэш)

## Запуск

```bash
# Запуск инфраструктуры
docker-compose up -d

# Frontend
cd frontend && npm install && npm run dev

# Backend
cd backend && npm install && npm run start:dev
```