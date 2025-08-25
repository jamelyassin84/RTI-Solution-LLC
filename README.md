# Task Manager CRUD Application

A comprehensive task management application built with Yii2 backend and React frontend, featuring full CRUD operations, filtering, pagination, and advanced features.

## Features

### Backend (Yii2)
- RESTful API for task management
- Task model with validation
- Filtering by status, priority, due date, and keyword search
- Pagination and sorting
- Soft delete support
- Tag system with many-to-many relations
- Status toggle endpoint
- Token-based authentication
- Audit logs
- PHPUnit tests

### Frontend (React)
- Modern React interface
- Task listing with filters
- Create, edit, delete tasks
- Status toggling
- Tag management
- Responsive design with Bootstrap

## Project Structure

```
/
├── backend/                 # Yii2 Application
│   ├── config/             # Configuration files
│   ├── controllers/        # API Controllers
│   ├── models/            # Data models
│   ├── migrations/        # Database migrations
│   ├── tests/             # PHPUnit tests
│   └── web/               # Web assets
├── frontend/              # React Application
│   ├── public/            # Public assets
│   ├── src/               # React source code
│   └── package.json       # NPM dependencies
├── docker-compose.yml     # Docker setup
└── README.md             # This file
```

## Setup Instructions

### Prerequisites
- PHP 8.0+ with extensions: pdo, pdo_mysql, mbstring, json, curl
- Composer
- Node.js 18+
- npm
- Docker and Docker Compose (for database only)

### Quick Start

1. **Clone and Setup**
   ```bash
   git clone <repository-url>
   cd task-manager
   chmod +x setup.sh
   ./setup.sh
   ```

2. **Start Development Environment**
   ```bash
   # Start everything (database + backend + frontend)
   ./start-dev.sh
   
   # Or start services individually:
   ./start-database.sh    # Start database only
   ./start-backend.sh     # Start Yii2 backend only
   ./start-frontend.sh    # Start React frontend only
   ```

### Manual Setup

1. **Database Setup**
   ```bash
   # Start MySQL database with Docker
   docker-compose up -d database phpmyadmin
   ```

2. **Backend Setup**
   ```bash
   cd backend
   composer install
   php yii migrate --interactive=0
   php yii serve --port=8081
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

### Available Scripts

- `./setup.sh` - Complete setup with database initialization
- `./start-dev.sh` - Start all services for development
- `./start-database.sh` - Start database and PHPMyAdmin only
- `./start-backend.sh` - Start Yii2 backend server
- `./start-frontend.sh` - Start React frontend server
- `./stop-database.sh` - Stop database containers
- `./run-tests.sh` - Run all tests
- `./build.sh` - Build frontend for production

## Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8081/api
- **PHPMyAdmin**: http://localhost:8082
- **Database**: localhost:3307

## Database Connection

- **Host**: localhost
- **Port**: 3307
- **Database**: task_manager
- **Username**: taskuser
- **Password**: taskpass
- Node.js 18+
- MySQL 8.0+
- Docker (optional)

### Backend Setup

1. Install Yii2 dependencies:
```bash
cd backend
composer install
```

2. Configure database in `config/db.php`

3. Run migrations:
```bash
php yii migrate
```

4. Start development server:
```bash
php yii serve
```

Backend will be available at `http://localhost:8080`

### Frontend Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm start
```

Frontend will be available at `http://localhost:3000`

## API Endpoints

### Tasks
- `GET /api/tasks` - List all tasks with filtering and pagination
- `GET /api/tasks/{id}` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task (soft delete)
- `PATCH /api/tasks/{id}/toggle-status` - Toggle task status
- `PATCH /api/tasks/{id}/restore` - Restore soft-deleted task

### Tags
- `GET /api/tags` - List all tags
- `POST /api/tags` - Create new tag

### Filtering Parameters
- `status` - Filter by status (pending, in_progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `due_date_from` - Filter by due date from
- `due_date_to` - Filter by due date to
- `search` - Search in title
- `tag` - Filter by tag name or ID
- `page` - Page number for pagination
- `per_page` - Items per page

### Example API Calls

```bash
# Get all tasks
curl http://localhost:8080/api/tasks

# Get tasks with filters
curl "http://localhost:8080/api/tasks?status=pending&priority=high&page=1&per_page=10"

# Create a task
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task","description":"Task description","status":"pending","priority":"medium","due_date":"2025-12-31"}'

# Update a task
curl -X PUT http://localhost:8080/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Task","status":"completed"}'

# Toggle task status
curl -X PATCH http://localhost:8080/api/tasks/1/toggle-status

# Delete task
curl -X DELETE http://localhost:8080/api/tasks/1
```

## Authentication

The application uses token-based authentication. Include the authorization header:

```bash
curl -H "Authorization: Bearer your-token-here" http://localhost:8080/api/tasks
```

Default token for testing: `test-token-123`

## Testing

Run PHPUnit tests:

```bash
cd backend
./vendor/bin/phpunit tests/
```

## Docker Setup (Optional)

Run the entire application with Docker:

```bash
docker-compose up -d
```

This will start:
- MySQL database on port 3306
- Yii2 backend on port 8080
- React frontend on port 3000

## Known Issues

- None at this time

## Assumptions

- Single user system (no user management)
- Simple token-based auth for demo purposes
- MySQL database for persistence
- Development environment setup

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request
# RTI-Solution-LLC
