#!/bin/bash

echo "🐳 Starting Microfrontend Development Environment with Docker..."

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

# Build and start all services
echo "🏗️ Building and starting all services..."
docker-compose up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check if all services are running
echo "🔍 Checking service status..."
docker-compose ps

# Test all endpoints
echo "🧪 Testing all endpoints..."
./test-all-apps.sh

echo ""
echo "🎉 Docker development environment is ready!"
echo ""
echo "🌐 Access your applications:"
echo "   Host App (React 18): http://localhost:3003"
echo "   Host App2 (React 19): http://localhost:3002"
echo "   Federated Module (React 18): http://localhost:3001"
echo ""
echo "📋 Useful commands:"
echo "   View logs: docker-compose logs -f"
echo "   Stop services: docker-compose down"
echo "   Restart services: docker-compose restart"
echo "   Rebuild services: docker-compose up --build"
echo ""
echo "Press Ctrl+C to stop all services"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping Docker services..."
    docker-compose down
    echo "✅ Docker services stopped"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Keep script running and show logs
docker-compose logs -f
