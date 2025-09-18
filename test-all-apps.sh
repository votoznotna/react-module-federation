#!/bin/bash

echo "🧪 Testing All Microfrontend Applications..."

# Test federated module
echo "📡 Testing federated module (port 3001)..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3001 | grep -q "200"; then
    echo "✅ Federated module (React 18) is responding"
else
    echo "❌ Federated module is not responding"
fi

# Test host app (React 18)
echo "🏠 Testing host app (port 3003)..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3003 | grep -q "200"; then
    echo "✅ Host app (React 18) is responding"
else
    echo "❌ Host app is not responding"
fi

# Test host app2 (React 19)
echo "🏠 Testing host app2 (port 3002)..."
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3002 | grep -q "200"; then
    echo "✅ Host app2 (React 19) is responding"
else
    echo "❌ Host app2 is not responding"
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
echo "   Federated Module (React 18): http://localhost:3001"
echo "   Host App (React 18): http://localhost:3003"
echo "   Host App2 (React 19): http://localhost:3002"
echo "   Remote Entry: http://localhost:3001/remoteEntry.js"
echo ""
echo "🎯 React Version Compatibility Demo:"
echo "   - Both host apps consume the same React 18 federated module"
echo "   - Host App uses React 18 (same version)"
echo "   - Host App2 uses React 19 (different version)"
echo "   - Module Federation handles version differences automatically"
