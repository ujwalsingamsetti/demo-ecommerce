#!/bin/bash

echo "🔍 MERN E-Commerce Setup Verification"
echo "======================================"

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js: $NODE_VERSION"
else
    echo "❌ Node.js: Not installed"
    echo "   Please install Node.js from https://nodejs.org/"
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm: $NPM_VERSION"
else
    echo "❌ npm: Not installed"
fi

# Check MongoDB
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB: Installed"
    if pgrep -x "mongod" > /dev/null; then
        echo "✅ MongoDB: Running"
    else
        echo "⚠️  MongoDB: Not running"
        echo "   Start with: brew services start mongodb/brew/mongodb-community"
    fi
else
    echo "⚠️  MongoDB: Not installed locally"
    echo "   You can use MongoDB Atlas instead"
fi

# Check if dependencies are installed
echo ""
echo "📦 Checking Dependencies..."

if [ -d "server/node_modules" ]; then
    echo "✅ Server dependencies: Installed"
else
    echo "❌ Server dependencies: Not installed"
    echo "   Run: cd server && npm install"
fi

if [ -d "client/node_modules" ]; then
    echo "✅ Client dependencies: Installed"
else
    echo "❌ Client dependencies: Not installed"
    echo "   Run: cd client && npm install"
fi

# Check environment files
echo ""
echo "🔧 Checking Configuration..."

if [ -f "server/.env" ]; then
    echo "✅ Server .env: Found"
else
    echo "❌ Server .env: Missing"
fi

if [ -f "client/.env" ]; then
    echo "✅ Client .env: Found"
else
    echo "❌ Client .env: Missing"
fi

echo ""
echo "🚀 Next Steps:"
echo "1. Update server/.env with your actual credentials"
echo "2. Install dependencies if not already installed"
echo "3. Start MongoDB if using local installation"
echo "4. Run: ./start.sh to start the application"