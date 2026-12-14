# Exercise 2 - JWT Authentication with Secure Cookies

MERN FSD backend exercise using Express, MongoDB/Mongoose, bcryptjs, JWT, and HTTP-only cookies.

## Requirements
- Node.js 18 or newer
- MongoDB running locally or a MongoDB connection URI

## Setup
1. Open this folder in VS Code.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env`.
4. Update `MONGO_URI` and replace `JWT_SECRET` with a long private random value. Set a private `ADMIN_PASSWORD` too.
5. Create the administrator: `npm run create-admin`
6. Start the server: `npm run dev` (or `npm start`).
7. Check `http://localhost:5000/health`.

Never upload `.env` or `node_modules` to GitHub. Only `.env.example` belongs in the repository.

## API routes
Base URL: `http://localhost:5000`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/health` | Public | Server health check |
| POST | `/api/auth/register` | Public | Register a USER account |
| POST | `/api/auth/login` | Public | Login and set HTTP-only cookie |
| POST | `/api/auth/logout` | Public | Clear authentication cookie |
| GET | `/api/users` | ADMIN | List all users |
| GET | `/api/users/:id` | Logged in | Get a user by ID |
| PUT | `/api/users/:id` | Logged in | Update name, email, or age |
| DELETE | `/api/users/:id` | ADMIN | Delete a user |

Registration JSON example:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "age": 22,
  "password": "Test@123456"
}
```

Login JSON example:
```json
{
  "email": "test@example.com",
  "password": "Test@123456"
}
```

The JWT is stored in an HTTP-only cookie named `token`. For local API testing, enable cookie handling in your API client. The middleware also accepts a Bearer token for testing.

## Project structure
```text
02-MERN-JWT-AUTH-EXERCISE/
├── config/db.js
├── controller/authController.js
├── controller/userController.js
├── middleware/authMiddleware.js
├── middleware/errorMiddleware.js
├── model/userSchema.js
├── routes/authRoute.js
├── routes/userRoute.js
├── scripts/createAdmin.js
├── service/authServices.js
├── service/userServices.js
├── utils/generateToken.js
├── .env.example
├── .gitignore
├── index.js
└── package.json
```
