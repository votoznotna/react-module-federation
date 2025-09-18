#!/bin/bash

echo "🏗️ Building Microfrontend Applications for Production..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed. Please install docker-compose first."
    exit 1
fi

echo "✅ Docker environment check passed"

# Kill any existing processes on the ports we need
echo "🔫 Killing existing processes on ports 3003, 3001, 3002..."
for port in 3003 3001 3002; do
    pid=$(lsof -ti:$port 2>/dev/null)
    if [ ! -z "$pid" ]; then
        echo "   Killing process $pid on port $port"
        kill -9 $pid 2>/dev/null || true
    else
        echo "   Port $port is free"
    fi
done

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker-compose down

# Build production images
echo "🏗️ Building production images..."
docker-compose build --no-cache

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Production build completed successfully!"
    echo ""
    echo "📦 Built images:"
    docker images | grep module-federation
    echo ""
    echo "🚀 To start production environment:"
    echo "   docker-compose up -d"
    echo ""
    echo "🌐 Access your applications:"
    echo "   Host App (React 18): http://localhost:3000"
    echo "   Host App2 (React 19): http://localhost:3002"
    echo "   Federated Module (React 18): http://localhost:3001"
else
    echo "❌ Production build failed!"
    exit 1
fi
