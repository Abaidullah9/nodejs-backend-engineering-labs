# Node.js Backend Engineering Labs

A progressive collection of **Node.js, Express, TypeScript, and MongoDB** backend modules tracing the evolution from raw HTTP/Express routing to layered MVC architecture, JWT authentication, and granular Role-Based Access Control (RBAC).

---

## Architecture Progression

```
Express Basics ─▶ Layered MVC ─▶ MongoDB & Mongoose ─▶ JWT Auth & Cookies ─▶ Granular RBAC & DTOs (TypeScript)
```

---

## Modules

| # | Directory | Stack | Focus |
|---|---|---|---|
| 01 | `01-express-basics/` | Express 5, MongoDB, Mongoose, Nodemon | Core HTTP/Express routing, filesystem basics, and initial MongoDB setup |
| 02 | `02-express-mvc-fundamentals/` | Node.js, Express, `dotenv` | Splitting routes, controllers, services, models, and middleware |
| 03 | `03-mvc-architecture/` | Express 5, Mongoose 9 | Structured MVC server with centralized config and middleware |
| 04 | `04-mvc-practice/` | Express 5, Mongoose 9, `jsonwebtoken`, `bcryptjs` | MVC REST API with password hashing and JWT authentication |
| 05 | `05-mvc-practice-v2/` | Express 5, Mongoose 9, `dotenv` | Refined MVC layout with modular routers and service separation |
| 06 | `06-jwt-authorization/` | TypeScript (`tsx`), Express 5, Mongoose 9 | TypeScript MVC server focused on authorization middleware and config |
| 07 | `07-todoist-mvc-api/` | Express 5, Mongoose 9, `jsonwebtoken`, `bcryptjs` | Task/project management REST API with auth middleware and services |
| 08 | `08-ecommerce-rbac-api/` | TypeScript (`tsx`), Express 5, Mongoose 9, `bcrypt`, `jsonwebtoken`, `multer`, `cookie-parser` | Full TypeScript REST API with DTOs, granular RBAC, file uploads, and Postman test collection |
| 09 | `09-ts-backend-starter/` | TypeScript (`ts-node`), Express 4, Mongoose 7, `nodemailer`, `express-fileupload`, `cors` | Reusable TypeScript backend starter with mail, uploads, interceptors, and Yarn config |

---

## Tech Stack

- **Runtime & Language:** Node.js, JavaScript (CommonJS/ESM), TypeScript (`tsx`, `ts-node`)
- **Web Framework:** Express 4 & Express 5
- **Database & ODM:** MongoDB, Mongoose
- **Security & Auth:** JWT (`jsonwebtoken`), cookie parsing (`cookie-parser`), password hashing (`bcrypt` / `bcryptjs`), CORS
- **Tooling & Uploads:** `multer`, `express-fileupload`, `nodemailer`, `dotenv`, `nodemon`, Postman collections (`08-ecommerce-rbac-api/E-Commerce_Negative_Tests.postman_collection.json`)

---

## Quick Start

Each module is self-contained with its own `package.json`:

```bash
cd <module-directory>
npm install       # or yarn install in 09-ts-backend-starter
```

Create a local `.env` file with your MongoDB URI and JWT secret (never committed to Git), then start the module:

```bash
npm run dev       # or npm start / node server.js depending on the module
```
