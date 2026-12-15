# Exercise 03 – User and Request Models (Bank Loan Requests)

A REST API built with Node.js, Express and MongoDB/Mongoose. It demonstrates a one-to-many relationship: one USER can create many loan requests. ADMIN users can review every request.

## Requirements
- Node.js (LTS recommended)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Postman
- MongoDB Compass (optional)

## 1. Install
Open a terminal in this project folder:

```bash
npm install
```

## 2. Configure environment
Copy `.env.example` and rename the copy to `.env`. Edit `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_fsd_bank_requests
NODE_ENV=development
JWT_SECRET=put_a_long_random_secret_here
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:3000
ADMIN_NAME=Bank Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@12345
ADMIN_AGE=30
```

Do not upload `.env` to GitHub. Use a unique JWT_SECRET. If using Atlas, replace MONGO_URI with your Atlas connection string.

## 3. Start the API

```bash
npm run dev
```

Open `http://localhost:5000/health`. Expected:

```json
{"success":true,"message":"Server is healthy"}
```

## 4. Create the ADMIN account
In a second terminal, run:

```bash
npm run create-admin
```

After the script says the admin was created, remove `ADMIN_PASSWORD` (and other ADMIN_* values if desired) from `.env`. Keep the admin email/password somewhere safe so you can log in. Do not run this script repeatedly to create multiple admins; it will not duplicate an existing email.

## 5. Postman setup
Create a collection named `MERN-FSD Bank Requests`. Set the base URL to `http://localhost:5000`. For protected routes, log in first. Postman should retain and send the `token` cookie automatically when cookie handling is enabled.

### Auth endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a USER |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Clear login cookie |
| GET | `/api/auth/me` | Current logged-in user |

Register example (the role is assigned by the server; do not send role):

```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "password": "Arun@12345",
  "age": 25
}
```

Login example:

```json
{
  "email": "arun@example.com",
  "password": "Arun@12345"
}
```

### USER request endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | `/api/requests` | Create a loan request |
| GET | `/api/requests/my` | List only my requests |
| GET | `/api/requests/:id` | Read own request |
| PATCH | `/api/requests/:id` | Edit own PENDING request |
| PATCH | `/api/requests/:id/cancel` | Cancel own PENDING request |

Create request body:

```json
{
  "loanType": "HOME",
  "amount": 2500000,
  "tenureMonths": 240,
  "purpose": "Purchase of a 2 BHK apartment in Chennai"
}
```

Only `loanType`, `amount`, `tenureMonths`, and `purpose` can be edited. The owner is always taken from the login cookie, never from the request body. A request cannot be edited or cancelled after it leaves PENDING.

### ADMIN request endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | `/api/requests` | List all requests with safe user details populated |
| GET | `/api/requests/:id` | Read any request |
| PATCH | `/api/requests/:id/status` | Approve or reject a PENDING request |
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get one user |
| GET | `/api/users/:id/requests` | Get one user's requests |
| DELETE | `/api/users/:id` | Delete a USER and their requests |

Approve body:

```json
{ "status": "APPROVED", "remarks": "Documents verified" }
```

Reject body (remarks required):

```json
{ "status": "REJECTED", "remarks": "Income documents are incomplete" }
```

There is intentionally no `DELETE /api/requests/:id` endpoint. The owner cancels a pending request instead. ADMIN accounts cannot be deleted.

## 6. Test the important role rules
1. Register USER A and USER B.
2. Log in as USER A and create a request. Copy its `_id`.
3. Log in as USER B and try to read USER A's request. Expect `403`.
4. Log in as ADMIN and call `GET /api/requests`. Confirm the user details are populated but no password is present.
5. Approve one request and reject another (rejection requires remarks).
6. Try editing a decided request. Expect `409`.
7. As ADMIN, delete USER A. The response includes `deletedRequests`.

## 7. Database
In MongoDB Compass, connect to `mongodb://127.0.0.1:27017` and open database `mern_fsd_bank_requests`. You should see `users` and `requests` collections.

## 8. GitHub submission
Run Git commands from the parent `MERN-FSD` repository folder, not from this exercise folder if this folder is nested inside an existing repository:

```bash
git status
git add 03-MERN-USER-REQUEST-EXERCISE
git commit -m "feat: add bank loan request exercise"
git push origin main
```

Before pushing, confirm `.env` and `node_modules` are not staged. Do not run `git init` inside this exercise folder if `MERN-FSD` is already your Git repository.

## API behavior notes
- `USER` can create, list and manage only their own requests.
- `ADMIN` can list and decide requests and use user-management routes.
- The request stores `user` and `reviewedBy` as references to the `User` collection.
- Responses populate only safe user fields (`name`, `email`, `role`); password hashes are never returned.
- Deleting a USER cascades to that user's requests.
