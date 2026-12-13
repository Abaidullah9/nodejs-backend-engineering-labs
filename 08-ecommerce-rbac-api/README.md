# TypeScript Practice Backend 🚀

A scalable and fully-typed Node.js/Express REST API backend designed for project management and team collaboration.

## 📝 Description

This repository serves as a robust backend infrastructure featuring an advanced, granular array-based **Role-Based Access Control (RBAC)** system. It comes equipped with secure JWT authentication and a full suite of management tools to handle projects, tasks, sections, comments, labels, and file uploads. 

The architecture is built with enterprise standards in mind: utilizing Data Transfer Objects (DTOs) for strict request validation, centralized error handling and messaging, and built-in database pagination.

## ✨ Key Features

- **Advanced RBAC:** Highly granular CRUD-based permissions stored natively in arrays. Complete control over exactly who can read, create, update, or delete specific resources.
- **Secure Authentication:** Cookie-based JWT authentication with encrypted passwords (bcrypt).
- **Project Management Core:** Full CRUD REST APIs for:
  - 📁 Projects & Sections
  - ✅ Tasks & Subtasks
  - 🏷️ Labels & Tags
  - 💬 Comments
  - 🖼️ Image Uploads (Multer)
- **Scalable Architecture:** Clean separation of concerns between Routes, Controllers, and Services.
- **Data Integrity:** Strict TypeScript types and DTO interfaces ensure reliable data flow.
- **Optimized Performance:** Native MongoDB pagination baked into all list endpoints.

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** JSON Web Tokens (JWT) & bcrypt
- **File Handling:** Multer

## 🚀 Getting Started

1. Clone the repository: `git clone https://github.com/Abaidullah9/To-Do-Backend.git`
2. Run `npm install`
3. Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/todo
   JWT_SECRET=your_super_secret_key
   ```
4. Run `npx tsc` to compile the TypeScript code.
5. Initialize Roles and Permissions: `npx tsx scripts/seedRoles.ts`
6. Start the server using `npm start` (or `npm run dev` if you configure nodemon).

## 📖 API Usage

By default, the server runs on `http://localhost:5000`.

### Authentication
- `POST /api/user/register` - Register a new user (Requires: name, email, password).
- `POST /api/user/login` - Authenticate user and receive a JWT cookie.
- `POST /api/user/logout` - Clear the JWT cookie.

### Core Endpoints (All require authentication & specific granular permissions)

*Note: You can pass `?page=1&limit=10` to any GET request for pagination.*

- **Projects:** `/api/project`
  - `GET /` - List your projects
  - `POST /` - Create a new project
  - `PUT /:id` - Update project
  - `DELETE /:id` - Delete project

- **Sections:** `/api/section`
  - `GET /:projectId` - List sections within a project
  - `POST /` - Create section (Requires: name, projectId)

- **Tasks:** `/api/task`
  - `POST /` - Create task
  - `GET /:projectId` - Get tasks by project
  - `GET /section/:sectionId` - Get tasks by section
  - `PUT /:id` - Update task (title, description, status, priority)
  - `DELETE /:id` - Delete task

- **Comments:** `/api/comment`
  - `POST /` - Add comment to a task
  - `GET /:taskId` - Get all comments on a task

- **Labels:** `/api/label`
  - `POST /`, `GET /`, `PUT /:id`, `DELETE /:id`

- **Images:** `/api/image`
  - `POST /` - Upload an image (form-data: `image`)
  - `GET /:name` - Retrieve an image

### Role-Based Access Control (RBAC) Admin APIs
Only users with `manage_roles` or `update_role` permissions can access these.
- **Roles:** `/api/role` (GET, POST, PUT, DELETE)
- **Permissions:** `/api/permission` (GET, POST, PUT, DELETE)
- **Assign Permission:** `POST /api/role/:id/permissions` (Body: `{ "permissions": ["id1", "id2"] }`)
