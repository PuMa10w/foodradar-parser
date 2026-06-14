#!/bin/bash
# FoodRadar Production Deployment Script

set -e

echo "🚀 Deploying FoodRadar Moscow..."

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm run build
cd ..

# Build backend
echo "🔧 Building backend..."
cd backend
npm run build
cd ..

# Run database migrations (if Prisma setup)
# npx prisma migrate deploy

# Restart services with PM2 or Docker
echo "🔄 Restarting services..."
docker-compose up -d

echo "✅ Deployed successfully!"
