# Root Dockerfile for GitHub Actions CI/CD
# Multi-stage build for monorepo

FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
COPY frontend/package*.json ./frontend/
COPY backend/package*.json ./backend/
RUN npm ci --legacy-peer-deps

FROM base AS frontend-builder
COPY frontend/ ./frontend/
WORKDIR /app/frontend
RUN npm run build

FROM base AS backend-builder
COPY backend/ ./backend/
WORKDIR /app/backend
RUN npm run build

FROM node:20-alpine AS production
WORKDIR /app

# Frontend
COPY --from=frontend-builder /app/frontend/.next ./frontend/.next
COPY --from=frontend-builder /app/frontend/public ./frontend/public
COPY --from=frontend-builder /app/frontend/package*.json ./frontend/
COPY --from=frontend-builder /app/frontend/node_modules ./frontend/node_modules

# Backend
COPY --from=backend-builder /app/backend/dist ./backend/dist
COPY --from=backend-builder /app/backend/package*.json ./backend/
COPY --from=backend-builder /app/backend/node_modules ./backend/node_modules

# Scrapers
COPY scripts/ ./scripts/

EXPOSE 3000 4000
CMD ["echo", "Use docker-compose or k8s/deploy.yaml for services"]