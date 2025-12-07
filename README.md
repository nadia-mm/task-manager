# Task Management Application

A full-stack task management application built with Spring Boot (backend) and React + TypeScript (frontend).

## Architecture

- **Backend (task-api)**: Java Spring Boot REST API with H2 in-memory database
- **Frontend (task-ui)**: React + TypeScript with Vite, served via Nginx
- **Containerization**: Docker and Docker Compose for easy deployment

## Features

- ✅ Create, read, update, and delete tasks
- 🔍 Search and filter tasks by status and category
- 📋 Task properties: title, description, status, category, due date
- 🎨 Modern React UI with TypeScript
- 🧪 Comprehensive unit tests for both backend and frontend

## Prerequisites

- Docker and Docker Compose
- (Optional) Java 21+(recommended: 21.0.8) and Maven 3.8.6(or higher) for local development
- (Optional) Node.js 20+(recommended: 20.19.x) for local development

## Quick Start

- [Running manually without Docker](#running-manually-without-docker)
- [Using Docker Compose](#using-docker-compose)

### Running manually without Docker

Please pay attention to the Node, Maven and Java versions mentioned in the Prerequisites section.
From the folder where you cloned the repo in different terminals, run the backend and frontend separately.:

#### Backend (task-api)

   ```bash
    cd task-api
   ./mvnw spring-boot:run
   ```
The API will be available at [http://localhost:8080/api/tasks](http://localhost:8080/api/tasks).
The Swagger UI will be available at [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html).

#### Frontend (task-ui)

   ```bash
   cd task-ui
   npm install
   npm run dev
   ```
The UI will be available at [http://localhost:5173](http://localhost:5173).

### Using Docker Compose
Ensure Docker and Docker Compose are installed on your machine.

```bash
git clone https://github.com/nadia-mm/task-manager.git
cd task-manager
docker-compose up --build
```

Access the application:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:8080/api/tasks
   - **Swagger UI**: http://localhost:8080/swagger-ui.html

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| GET | `/api/tasks/search?keyword={keyword}` | Search tasks |
| GET | `/api/tasks/filter?status={status}&category={category}` | Filter tasks |

## Running Tests

### Backend Tests

```bash
cd task-api
./mvnw test
```

### Frontend Tests

```bash
cd task-ui
npm test
```

## Project Structure

```
.
├── docker-compose.yml          # Docker Compose configuration
├── .gitignore                  # Git ignore patterns
├── README.md                   # Project documentation
├── task-api/                   # Backend Spring Boot application
│   └── task-api/
│       ├── Dockerfile
│       ├── pom.xml
│       ├── mvnw                # Maven wrapper (Unix)
│       ├── mvnw.cmd            # Maven wrapper (Windows)
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/com/nadia_mm/task_api/
│       │   │   │   ├── TaskApiApplication.java
│       │   │   │   ├── Task.java           # Task entity
│       │   │   │   ├── Status.java         # Status enum
│       │   │   │   ├── TaskRepository.java # Data access layer
│       │   │   │   ├── TaskService.java    # Business logic
│       │   │   │   └── TaskController.java # REST endpoints
│       │   │   └── resources/
│       │   │       └── application.properties
│       │   └── test/
│       │       └── java/com/nadia_mm/task_api/
│       │           ├── TaskApiApplicationTests.java
│       │           ├── TaskTest.java
│       │           ├── TaskRepositoryTest.java
│       │           ├── TaskServiceTest.java
│       │           └── TaskControllerTest.java
│       └── target/              # Build output (gitignored)
└── task-ui/                    # Frontend React application
    ├── Dockerfile
    ├── nginx.conf              # Nginx configuration
    ├── package.json
    ├── tsconfig.json
    ├── vitest.config.ts
    ├── index.html
    ├── public/                 # Static assets
    └── src/
        ├── main.ts             # Application entry point
        ├── App.tsx             # Root component
        ├── style.css
        ├── types.ts            # TypeScript type definitions
        ├── constants.ts
        ├── api/
        │   └── task.ts         # API client functions
        ├── components/
        │   ├── TaskList.tsx
        │   ├── TaskItem.tsx
        │   ├── TaskForm.tsx
        │   ├── SearchFilter.tsx
        │   └── ConfirmDialog.tsx
        └── test/
            ├── setup.ts
            ├── api.test.ts
            ├── TaskList.test.tsx
            ├── TaskItem.test.tsx
            ├── TaskForm.test.tsx
            ├── SearchFilter.test.tsx
            └── ConfirmDialog.test.tsx
```

## Technologies Used

### Backend
- Java 17
- Spring Boot 3.x
- Spring Data JPA
- H2 Database
- JUnit 5
- Maven
- Swagger/OpenAPI

### Frontend
- React 18
- TypeScript
- Vite
- Vitest (testing)
- Material UI

### DevOps
- Docker
- Docker Compose
- Nginx

## Environment Variables

### task-api
- `SPRING_DATASOURCE_URL`: Database connection URL (default: `jdbc:h2:mem:tasksdb`)
- `SPRING_DATASOURCE_USERNAME`: Database username (default: `sa`)
- `SPRING_DATASOURCE_PASSWORD`: Database password (default: empty)
