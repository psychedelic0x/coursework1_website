#!/bin/bash

echo "🚀 Starting TrendThreads Backend..."
echo "📁 Directory: $(pwd)/backend"
echo ""

cd backend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

echo "🔧 Starting server..."
node server.js 