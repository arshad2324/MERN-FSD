# Exercise 02 — MERN JWT Authentication with Secure Cookies

Standalone Express + MongoDB authentication API for the T.I.M.E. MERN FSD exercise. This project is written independently and does not reuse Exercise 1.

## 1. Requirements
- Node.js LTS and npm
- MongoDB local service or MongoDB Atlas
- Postman and MongoDB Compass

## 2. Setup (PowerShell / VS Code terminal)
```bash
npm install
```
Copy `.env.example` to `.env`, then edit the values. Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
Paste the output as `JWT_SECRET`. Keep `.env` private; it is ignored by Git.

## 3. Run
```bash
npm start
```
Development mode:
```bash
npm run dev
```
Check `GET http://localhost:5000/health`.

## 4. Create the first ADMIN (run once)
Ensure `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_AGE` are configured in `.env`, then:
```bash
node scripts/createAdmin.js
```
Run it a second time to confirm it does not create another admin. After successful creation, remove `ADMIN_PASSWORD` from `.env`. Do not commit `.env`.

## 5. API routes
| Method | Route | Access |
|---|---|---|
| GET | `/health` | Public |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/logout` | Logged in |
| GET | `/api/auth/me` | Logged in |
| GET | `/api/users` | ADMIN |
| GET | `/api/users/:id` | Own profile or ADMIN |
| PATCH | `/api/users/:id` | Own profile or ADMIN |
| DELETE | `/api/users/:id` | ADMIN |

There is intentionally no `POST /api/users` endpoint.

### Register example
```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "password": "Secure@123",
  "age": 24
}
```
Registration always creates `USER`, ignores a supplied `role`, and does not log the user in.

### Login example
```json
{ "email": "arun@example.com", "password": "Secure@123" }
```
Postman stores the `token` cookie. The JWT is not returned in the JSON body. Use the same Postman cookie session for protected requests.

### Update example
```json
{ "age": 25 }
```
Only include fields being changed. Password updates use document `.save()` so schema validation and bcrypt hashing run.

## 6. Security notes
- The JWT payload contains only the user id.
- The token is stored in an `httpOnly`, `sameSite: strict` cookie.
- `secure` is enabled only in production (HTTPS).
- The user's current role is loaded from MongoDB on every protected request.
- Logout clears the browser cookie; a copied stateless JWT remains valid until expiry, as described in the exercise.
- Passwords are hashed with bcrypt and excluded from normal query results.

## 7. MongoDB
Database: `mern_fsd_jwt_auth`; collection: `users`. Mongoose creates a unique index for email. Verify that every stored password begins with a bcrypt prefix such as `$2a$` or `$2b$`.

## 8. Important
For local development, `NODE_ENV=development` means cookies work over localhost HTTP. In production, deploy behind HTTPS so the `secure` cookie is sent. This exercise does not include a frontend; test the API using Postman as specified.
