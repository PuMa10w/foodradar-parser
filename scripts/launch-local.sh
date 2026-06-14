#!/bin/bash
# FoodRadar Local Launcher

echo "🚀 Starting FoodRadar Moscow..."

# Check if node_modules exists
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install --workspace=frontend
fi

# Start dev servers
echo "🌐 Starting frontend on http://localhost:3000"
npm run dev --workspace=frontend &

FRONTEND_PID=$!

# Wait for server
sleep 3
echo "
✅ FoodRadar запущен!
📱 Откройте в браузере: http://localhost:3000
🛑 Для остановки: kill $FRONTEND_PID
"

wait $FRONTEND_PID
