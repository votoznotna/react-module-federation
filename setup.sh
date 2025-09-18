#!/bin/bash

echo "🚀 Setting up Microfrontend Module Federation Demo..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies for federated module
echo "📦 Installing dependencies for federated module..."
cd federated-module
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies for federated module"
    exit 1
fi
cd ..

# Install dependencies for host app
echo "📦 Installing dependencies for host app..."
cd host-app
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies for host app"
    exit 1
fi
cd ..

# Install dependencies for host app2
echo "📦 Installing dependencies for host app2..."
cd host-app2
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies for host app2"
    exit 1
fi
cd ..

echo "✅ All dependencies installed successfully!"

# Create environment files if they don't exist
if [ ! -f "federated-module/.env" ]; then
    echo "📝 Creating environment file for federated module..."
    cat > federated-module/.env << EOF
REACT_APP_WEATHER_API_KEY=demo
REACT_APP_API_BASE_URL=http://localhost:3001
REACT_APP_ENVIRONMENT=development
EOF
fi

if [ ! -f "host-app/.env" ]; then
    echo "📝 Creating environment file for host app..."
    cat > host-app/.env << EOF
REACT_APP_FEDERATED_MODULE_URL=http://localhost:3001/remoteEntry.js
REACT_APP_ENVIRONMENT=development
EOF
fi

if [ ! -f "host-app2/.env" ]; then
    echo "📝 Creating environment file for host app2..."
    cat > host-app2/.env << EOF
REACT_APP_FEDERATED_MODULE_URL=http://localhost:3001/remoteEntry.js
REACT_APP_ENVIRONMENT=development
EOF
fi

echo "🎉 Setup completed successfully!"
echo ""
echo "To start the applications:"
echo "1. Start federated module: cd federated-module && npm start"
echo "2. Start host app: cd host-app && npm start"
echo "3. Start host app2: cd host-app2 && npm start"
echo ""
echo "Or use Docker:"
echo "docker-compose up --build"
echo ""
echo "Access the applications:"
echo "- Host App (React 18): http://localhost:3003"
echo "- Host App2 (React 19): http://localhost:3002"
echo "- Federated Module (React 18): http://localhost:3001"
