#!/bin/bash

echo "🧪 Testing Microfrontend Setup..."

# Test federated module
echo "📡 Testing federated module (port 3001)..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3001 | grep -q "200"; then
    echo "✅ Federated module is responding"
else
    echo "❌ Federated module is not responding"
fi

# Test host app
echo "🏠 Testing host app (port 3000)..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 | grep -q "200"; then
    echo "✅ Host app is responding"
else
    echo "❌ Host app is not responding"
fi

# Test remoteEntry.js
echo "🔗 Testing remoteEntry.js..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/remoteEntry.js | grep -q "200"; then
    echo "✅ remoteEntry.js is accessible"
else
    echo "❌ remoteEntry.js is not accessible"
fi

echo ""
echo "🌐 Access your applications:"
echo "   Host App: http://localhost:3000"
echo "   Federated Module: http://localhost:3001"
echo "   Remote Entry: http://localhost:3001/remoteEntry.js"
