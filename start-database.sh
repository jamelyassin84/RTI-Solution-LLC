#!/bin/bash
echo "Starting MySQL database..."
docker-compose up -d database phpmyadmin
echo "Database started!"
echo "PHPMyAdmin: http://localhost:8082"
echo "MySQL connection: localhost:3307"
