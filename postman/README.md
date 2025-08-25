# Postman Collection for Task Manager API

This directory contains Postman collections and environment files for testing the Task Manager API.

## Collections

1. **task-manager-api.postman_collection.json** - Complete API collection with all endpoints
2. **task-manager-environment.postman_environment.json** - Environment variables for local development

## How to Import

1. Open Postman
2. Click "Import" button
3. Select the JSON files from this directory
4. The collection and environment will be imported

## Environment Variables

- `base_url`: http://localhost:8080/api
- `auth_token`: test-token-123

## Endpoints Included

### Tasks
- GET /tasks - List all tasks with filtering
- GET /tasks/{id} - Get specific task
- POST /tasks - Create new task
- PUT /tasks/{id} - Update task
- DELETE /tasks/{id} - Delete task
- PATCH /tasks/{id}/toggle-status - Toggle task status
- PATCH /tasks/{id}/restore - Restore deleted task

### Tags
- GET /tags - List all tags
- POST /tags - Create new tag
- PUT /tags/{id} - Update tag
- DELETE /tags/{id} - Delete tag

### Authentication
- POST /auth/login - Login (demo only)

### Audit Logs
- GET /task-logs - Get audit logs
