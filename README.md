# Express.js CRUD API with Multiple Databases

A beginner-friendly Express.js project demonstrating CRUD operations with PostgreSQL, MongoDB, and Redis using Docker.

## Project Structure

```
project/
├── docker-compose.yml      # Docker services configuration
├── package.json            # Dependencies
├── server.js               # Main Express app
├── postgres/               # PostgreSQL module
│   ├── db.js              # Connection & table setup
│   ├── controller.js      # CRUD operations
│   └── routes.js          # API endpoints
├── mongodb/                # MongoDB module
│   ├── db.js              # Connection setup
│   ├── model.js           # Mongoose schema
│   ├── controller.js      # CRUD operations
│   └── routes.js          # API endpoints
└── redis/                  # Redis module
    ├── db.js              # Connection setup
    ├── controller.js      # CRUD operations
    └── routes.js          # API endpoints
```

## Quick Start

### 1. Start Databases with Docker

```bash
docker-compose up -d
```

Wait for all services to be healthy (~10 seconds):
```bash
docker-compose ps
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Server

```bash
npm start
```

You should see:
```
✅ Server running on http://localhost:3000
Available endpoints:
  - /postgres/students (PostgreSQL)
  - /mongo/students (MongoDB)
  - /redis/students (Redis)
```

## API Endpoints

### PostgreSQL (`/postgres/students`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/postgres/students` | Create a new student |
| GET | `/postgres/students` | Get all students |
| GET | `/postgres/students/:id` | Get student by ID |
| PUT | `/postgres/students/:id` | Update student |
| DELETE | `/postgres/students/:id` | Delete student |

### MongoDB (`/mongo/students`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/mongo/students` | Create a new student |
| GET | `/mongo/students` | Get all students |
| GET | `/mongo/students/:id` | Get student by ID |
| PUT | `/mongo/students/:id` | Update student |
| DELETE | `/mongo/students/:id` | Delete student |

### Redis (`/redis/students`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/redis/students` | Create a new student |
| GET | `/redis/students` | Get all students |
| GET | `/redis/students/:id` | Get student by ID |
| PUT | `/redis/students/:id` | Update student |
| DELETE | `/redis/students/:id` | Delete student |

## Example API Requests

### Create a Student (PostgreSQL)

```bash
curl -X POST http://localhost:3000/postgres/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 20
  }'
```

### Get All Students (PostgreSQL)

```bash
curl http://localhost:3000/postgres/students
```

### Get Student by ID (PostgreSQL)

```bash
curl http://localhost:3000/postgres/students/1
```

### Update Student (PostgreSQL)

```bash
curl -X PUT http://localhost:3000/postgres/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "age": 21
  }'
```

### Delete Student (PostgreSQL)

```bash
curl -X DELETE http://localhost:3000/postgres/students/1
```

The same structure applies to `/mongo` and `/redis` endpoints.

## Data Model

All databases store the same Student data:

| Field | Type | Description |
|-------|------|-------------|
| id | integer/string | Unique identifier |
| name | string | Student name |
| email | string | Student email |
| age | integer | Student age |
| created_at | timestamp | Creation timestamp |

## Database Details

### PostgreSQL
- **Image**: postgres:15
- **Port**: 5432
- **Database**: students_db
- **User**: postgres
- **Password**: password123
- **Table**: students (auto-created)

### MongoDB
- **Image**: mongo:6
- **Port**: 27017
- **Database**: students_db
- **Username**: admin
- **Password**: password123
- **Collection**: students (auto-created)

### Redis
- **Image**: redis:7
- **Port**: 6379
- **Storage**: Key-value (student:{id})

## Stopping Services

```bash
# Stop and remove containers
docker-compose down

# Remove containers and volumes
docker-compose down -v
```

## Development Mode

Install nodemon for auto-restart on file changes:

```bash commands needed
npm install --save-dev nodemon
npm run dev
`