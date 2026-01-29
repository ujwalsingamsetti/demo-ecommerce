#!/bin/bash

# MERN E-Commerce Startup Script

echo "🚀 Starting MERN E-Commerce Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running (for local MongoDB)
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB or use MongoDB Atlas."
    echo "   For local MongoDB, run: brew services start mongodb/brew/mongodb-community"
fi

echo "📦 Installing dependencies..."

# Install server dependencies
echo "Installing server dependencies..."
cd server
if [ ! -d "node_modules" ]; then
    npm install
fi

# Install client dependencies
echo "Installing client dependencies..."
cd ../client
if [ ! -d "node_modules" ]; then
    npm install
fi

echo "🔧 Starting servers..."

# Start server in background
cd ../server
npm run dev &
SERVER_PID=$!

# Wait a moment for server to start
sleep 3

# Start client
cd ../client
npm run dev &
CLIENT_PID=$!

echo "✅ Application started successfully!"
echo "🖥️  Client: http://localhost:5173"
echo "🔧 Server: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup processes
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $SERVER_PID 2>/dev/null
    kill $CLIENT_PID 2>/dev/null
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for processes
wait