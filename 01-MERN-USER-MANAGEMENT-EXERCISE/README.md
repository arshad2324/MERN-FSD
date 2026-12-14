# MERN-FSD User Management Exercise

Backend REST API for the T.I.M.E MERN FSD User Management CRUD assignment.

## Requirements

- Node.js LTS and npm
- MongoDB local installation or MongoDB Atlas
- Postman
- MongoDB Compass (recommended for verification)

## Setup

1. Open this exercise folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` in `.env` to your local MongoDB connection string or Atlas connection string.
5. Start the API:

   ```bash
   npm start
   ```

   For development with auto-restart:

   ```bash
   npm run dev
   ```

The API starts at `http://localhost:5000` by default.

## User fields

| Field | Rule |
|---|---|
| name | Required, non-empty, trimmed |
| email | Required, valid format, lowercase, unique |
| password | Required, minimum 8 characters, uppercase + lowercase + special character; bcrypt hash stored |
| age | Required, number, minimum 18 |
| role | `USER` or `ADMIN`; defaults to `USER` |

Passwords are excluded from API responses.

## API endpoints

| Method | URL | Purpose | Success |
|---|---|---|---|
| GET | `/health` | Health check | 200 |
| POST | `/api/users` | Create user | 201 |
| GET | `/api/users` | Get all users | 200 |
| GET | `/api/users/:id` | Get one user | 200 |
| PATCH | `/api/users/:id` | Update sent fields only | 200 |
| DELETE | `/api/users/:id` | Delete user | 200 |

### Create user example

`POST http://localhost:5000/api/users`

```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "password": "Secure@123",
  "age": 24
}
```

Role is optional and defaults to `USER`. To create an admin, include `"role": "ADMIN"`.

### Update example

`PATCH http://localhost:5000/api/users/USER_ID`

```json
{
  "age": 25
}
```

Only include fields that should change. A new password is validated and hashed again.

## Common status codes

- `200`: successful read, update, delete or health check
- `201`: user created
- `400`: validation failure, invalid ID or empty PATCH body
- `404`: user or route not found
- `409`: duplicate email
- `500`: unexpected server error

Validation errors use a JSON response with `success: false`, `message: "Validation failed"` and an `errors` array.

## Verify in MongoDB Compass

Connect using the same MongoDB URI. The database `mern_user_management` and collection `users` are created when the first user is inserted. Verify that documents contain `name`, `email`, `password`, `age`, `role`, `createdAt`, and `updatedAt`. The password should be a bcrypt hash beginning with `$2`. Check the collection's Indexes tab for the unique email index.

## Postman

Import `postman/MERN-FSD-User-Management.postman_collection.json`. Run the requests in order. The collection includes CRUD examples and validation/error cases. For requests that need a user ID, the create request saves it automatically as a collection variable named `userId`.
