# План улучшения FoodRadar Moscow

## 🔴 КРИТИЧНО - Что не хватает для MVP

### Backend (NestJS)
1. **Database models** - нет Prisma схем
   - `backend/prisma/schema.prisma` - нужна автогенерация таблиц
   - Связи: Product ↔ Store ↔ Price ↔ Cart

2. **Authentication** - нет JWT auth
   - `backend/src/auth/` - модуль аутентификации
   - Login/register endpoints

3. **Real scraper integration** - только mock
   - Подключить aiohttp к catalog-ceny.ru
   - Redis кеш для цен (15 мин таймаут)

4. **WebSocket сервер** - не подключён к Next.js
   - Нужно: `npm install socket.io-client` в frontend
   - Подключить к gateway

### Frontend (Next.js)
1. **Dependencies** - package.json неполный
   - lucide-react (есть)
   - framer-motion (есть)
   - next-pwa (нужно установить)
   - socket.io-client
   - meilisearch (для поиска)

2. **API routes** - нет реальных эндпоинтов
   - `frontend/src/pages/api/search.ts`
   - `frontend/src/pages/api/products/[id].ts`
   - `frontend/src/pages/api/cart.ts`

3. **GraphQL client** - api.ts неполный
   - Добавить URQL или Apollo Client
   - Query для продуктов

4. **Styles** - globals.css фрагментарный
   - Полные стили для всех компонентов
   - Анимации для иконок

### Scrapers
1. **intelligent-scraper.py** - нужно подключить fuzzy-matcher
2. **backup-sources.py** - добавить в cron
3. **db-integrate.py** - заполнить базу PostgreSQL

### Configuration
1. **tailwind.config.js** - добавить темы
2. **tsconfig.json** - настроить алиасы @/
3. **docker-compose.yml** - добавить volumes для БД

## 🟡 ВАЖНО - UX улучшения

### Мобильные фичи
- Haptic feedback на кнопки
- Swipe-to-delete в корзине
- Long press для добавления в корзину
- Share sheet для товаров

### Поиск
- Suggestions API (popular searches)
- Recent searches (localStorage)
- Typo tolerance (fuzziness)

### Карта
- Real mapbox/glide integration
- Store markers с ценами
- Route optimization

## 🟢 ДОПОЛНИТЕЛЬНО - Enterprise фичи

### Performance
- Image optimization (next/image)
- Bundle analyzer
- Lazy loading для компонентов

### SEO
- OG images generation
- Meta tags for products
- JSON-LD structured data

### Analytics
- Yandex Metrika
- Google Analytics
- Custom events

### Monitoring
- Sentry error tracking
- Log aggregation
- Uptime monitoring

## ✅ Готово

- 20 магазинов в config/stores.json
- Fuzzy matching алгоритм
- PWA (sw.js + manifest)
- Telegram bot scaffold
- Docker Dockerfiles
- CI/CD workflows
