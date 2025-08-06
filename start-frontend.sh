#!/bin/bash

echo "🎨 Starting TrendThreads Frontend..."
echo "📁 Directory: $(pwd)/frontend"
echo ""

cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

echo "🔧 Starting development server..."
npm run dev 