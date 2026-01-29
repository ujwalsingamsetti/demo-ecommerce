#!/bin/bash

# MERN E-Commerce Optimized Startup Script

echo "🚀 Starting MERN E-Commerce Application..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

print_status "Node.js found: $(node --version)"

# Kill any existing processes on ports 3001 and 5173
echo "🧹 Cleaning up existing processes..."
lsof -ti:3001 | xargs kill -9 2>/dev/null || true
lsof -ti:5173 | xargs kill -9 2>/dev/null || true

# Install dependencies if needed
echo "📦 Checking dependencies..."

# Server dependencies
cd server
if [ ! -d "node_modules" ] || [ ! -f "package-lock.json" ]; then
    print_status "Installing server dependencies..."
    npm install --silent
else
    print_status "Server dependencies already installed"
fi

# Client dependencies
cd ../client
if [ ! -d "node_modules" ] || [ ! -f "package-lock.json" ]; then
    print_status "Installing client dependencies..."
    npm install --silent
else
    print_status "Client dependencies already installed"
fi

cd ..

# Create data directory if it doesn't exist
mkdir -p server/data

echo "🔧 Starting servers..."

# Start server
cd server
npm run dev > ../server.log 2>&1 &
SERVER_PID=$!
cd ..

# Wait for server to start
echo "⏳ Waiting for server to start..."
sleep 3

# Check if server is running
if curl -s http://localhost:3001/health > /dev/null; then
    print_status "Server started successfully on port 3001"
else
    print_warning "Server may still be starting..."
fi

# Start client
cd client
npm run dev > ../client.log 2>&1 &
CLIENT_PID=$!
cd ..

# Wait for client to start
echo "⏳ Waiting for client to start..."
sleep 5

print_status "Application started successfully!"
echo ""
echo "🌐 Frontend: http://localhost:5173"
echo "🔧 Backend:  http://localhost:3001"
echo "📊 Health:   http://localhost:3001/health"
echo ""
echo "📝 Logs:"
echo "   Server: tail -f server.log"
echo "   Client: tail -f client.log"
echo ""
echo "Press Ctrl+C to stop both servers"

# Function to cleanup processes
cleanup() {
    echo ""
    print_status "Stopping servers..."
    kill $SERVER_PID 2>/dev/null || true
    kill $CLIENT_PID 2>/dev/null || true
    
    # Kill any remaining processes
    lsof -ti:3001 | xargs kill -9 2>/dev/null || true
    lsof -ti:5173 | xargs kill -9 2>/dev/null || true
    
    print_status "Cleanup completed"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for processes
wait