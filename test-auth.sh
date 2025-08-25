#!/bin/bash

echo "Testing Task Manager Authentication..."
echo "====================================="

# Test login endpoint
echo "1. Testing login with valid credentials..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}')

echo "Login Response:"
echo "$LOGIN_RESPONSE" | jq '.'

# Extract token from response
TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.token')

if [ "$TOKEN" != "null" ] && [ "$TOKEN" != "" ]; then
  echo ""
  echo "✅ Login successful! Token: $TOKEN"
  
  # Test an authenticated endpoint
  echo ""
  echo "2. Testing authenticated tasks endpoint..."
  TASKS_RESPONSE=$(curl -s -X GET http://localhost:8081/api/tasks \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN")
  
  echo "Tasks Response:"
  echo "$TASKS_RESPONSE" | jq '.'
  
else
  echo ""
  echo "❌ Login failed!"
fi

echo ""
echo "3. Testing CORS headers..."
curl -s -I http://localhost:8081/api/auth/login | grep -i "access-control"

echo ""
echo "Authentication test completed!"
