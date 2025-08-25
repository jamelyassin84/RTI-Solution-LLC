#!/bin/bash
echo "Starting Yii2 backend server..."
cd backend
php yii serve --port=8080 --docroot=web
