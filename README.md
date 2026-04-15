# TaskMaster Pro - MVP API

Corporate task management backend MVP built with Node.js, TypeScript, Express, Prisma, and SQLite.

## Tech Stack

- Node.js + TypeScript
- Express API
- Prisma ORM
- SQLite database (`file:./dev.db`)
- Jest for testing

## Project Structure (Clean Architecture)

- `src/domain`: Entities and repository interfaces
- `src/application`: Use cases and application errors
- `src/infrastructure`: Prisma client and repository implementation
- `src/presentation`: HTTP routes, validation, and global error middleware

## Data Model (SQLite with Prisma)

`Task` model fields:
- `id` (autoincrement integer, primary key)
- `title` (string, required)
- `description` (string, optional)
- `status` (string: `pending` or `completed`, default `pending`)
- `createdAt` (datetime, default current timestamp)

Schema location: `prisma/schema.prisma`.

## API Endpoints

Base URL: `http://localhost:3000/api/tasks`

- `POST /` - Create task
- `GET /` - List all tasks
- `GET /?status=pending|completed` - Filter tasks by status
- `GET /:id` - Get task by id
- `PUT /:id` - Update title, description, or status
- `DELETE /:id` - Delete task

Additional endpoint:
- `GET /health` - Health check

## Validation and Error Handling

- Request payloads and query params are validated with Zod.
- Invalid payloads return `400` with validation details.
- Not found resources return `404`.
- Unexpected errors return `500` with a generic message.
- All errors are handled by global middleware in `src/presentation/http/middlewares/error-handler.ts`.

## Setup and Run

1. Install dependencies:
   - `npm install`
2. Create environment file:
   - Copy `.env.example` to `.env`
3. Generate Prisma client:
   - `npm run prisma:generate`
4. Run migration:
   - `npm run prisma:migrate`
5. Start in development:
   - `npm run dev`

Production mode:
- `npm run build`
- `npm start`

## Run Tests

- `npm test`

Current automated test:
- `tests/task-service.spec.ts` validates the task filtering function by status.

## Final Deliverables Included

- `.cursorrules` with Clean Architecture, strong typing, and documentation standards.
- `README.md` with startup instructions, architecture overview, and API behavior.

## Prompts Used

1. "You are a freelance developer. You need to launch an MVP for a corporate task management tool."
2. "Generate rules for this project: use Clean Architecture, strong typing, and professional documentation standards."
3. "Create a data model in SQLite using an ORM (Prisma or SQLAlchemy) for a task app with fields: id, title, description, status (pending/completed), and creation date."
4. "Generate the API endpoints to manage tasks. Include data validation and global error handling. Also, create a function to filter tasks by status."
5. "Stack: Node.js or Python / DB: SQLite (No config.) / Testing: Jest or Pytest / Final Deliverables: The .cursorrules file used and README.md explaining how to run the app and prompts used."

## Important Note

If `npm install` fails with `E401 Unable to authenticate`, run `npm login` in your terminal and retry installation.

# Health
curl "http://localhost:3000/health"

# Create task
curl -X POST "http://localhost:3000/api/tasks" \
  -H "Content-Type: application/json" \
  -d '{"title":"Prepare sprint demo","description":"Draft slides"}'

# List all tasks
curl "http://localhost:3000/api/tasks"

# List by status
curl "http://localhost:3000/api/tasks?status=pending"
curl "http://localhost:3000/api/tasks?status=completed"

# Get task by id
curl "http://localhost:3000/api/tasks/1"

# Update task (mark completed)
curl -X PUT "http://localhost:3000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# Update task (title/description)
curl -X PUT "http://localhost:3000/api/tasks/1" \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated title","description":"Updated description"}'

# Delete task
curl -X DELETE "http://localhost:3000/api/tasks/1"
