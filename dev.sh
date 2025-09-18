#!/bin/bash

echo "🚀 Starting Microfrontend Development Environment..."

# Kill any existing processes on the ports we need
echo "🔫 Killing existing processes on ports 3003, 3001, 3002..."
for port in 3003 3001 3002; do
    pid=$(lsof -ti:$port 2>/dev/null)
    if [ ! -z "$pid" ]; then
        echo "   Killing process $pid on port $port"
        kill -9 $pid 2>/dev/null || true
        sleep 1
    else
        echo "   Port $port is free"
    fi
done

echo "✅ Port cleanup completed"

# Start federated module in background
echo "📦 Starting federated module on port 3001..."
cd federated-module
npm start &
FEDERATED_PID=$!
cd ..

# Wait a moment for federated module to start
sleep 5

# Start host app
echo "🏠 Starting host app on port 3003..."
cd host-app
npm start &
HOST_PID=$!
cd ..

# Wait a moment for host app to start
sleep 5

# Start host app2
echo "🏠 Starting host app2 on port 3002..."
cd host-app2
npm start &
HOST2_PID=$!
cd ..

echo "✅ All applications are starting..."
echo ""
echo "🌐 Access your applications:"
echo "   Host App (React 18): http://localhost:3003"
echo "   Host App2 (React 19): http://localhost:3002"
echo "   Federated Module (React 18): http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop all applications"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping applications..."
    kill $FEDERATED_PID 2>/dev/null
    kill $HOST_PID 2>/dev/null
    kill $HOST2_PID 2>/dev/null
    echo "✅ Applications stopped"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for all processes
wait
