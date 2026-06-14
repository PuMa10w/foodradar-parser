@echo off
echo 🚀 Starting FoodRadar Moscow...

if not exist "frontend\node_modules" (
    echo 📦 Installing dependencies...
    npm install --workspace=frontend
)

echo 🌐 Starting frontend on http://localhost:3000
npm run dev --workspace=frontend
