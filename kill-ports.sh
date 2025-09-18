#!/bin/bash

# Kill processes on specific ports
# Usage: ./kill-ports.sh [port1] [port2] [port3] ...

echo "🔫 Killing processes on specified ports..."

if [ $# -eq 0 ]; then
    # Default ports if none specified
    ports=(3003 3001 3002)
else
    # Use provided ports
    ports=("$@")
fi

for port in "${ports[@]}"; do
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
