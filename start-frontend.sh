#!/bin/bash
echo "Starting React frontend server..."
cd frontend
# Kill any existing React processes first
pkill -f "react-scripts start" 2>/dev/null || true
sleep 2
# Check if port 3000 is available, otherwise use 3001
if lsof -i :3000 >/dev/null 2>&1; then
    echo "Port 3000 is busy, starting on port 3001..."
    PORT=3001 npm start
else
    npm start
fi
