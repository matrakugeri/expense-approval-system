# Expense Approval System - Backend

Backend API for an expense approval workflow built with **Node.js**, **Express.js**, and **MongoDB Atlas**.

## Features

### Authentication

* User registration
* User login
* JWT authentication using HTTP-only cookies
* Role-based authorization (Employee / Manager)

### Employee

* Submit an expense request
* View personal expense requests

### Manager

* View all pending expense requests
* Approve an expense request
* Reject an expense request with a rejection reason

## Business Rules

* Expenses with an amount **greater than €50** are automatically rejected and do not require manager review.
* Expenses with an amount **less than or equal to €50** are created with a **PENDING** status and can be reviewed by a manager.

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT
* bcryptjs

## API Endpoints

### Authentication

| Method | Endpoint              |
| ------ | --------------------- |
| POST   | `/api/v1/auth/signup` |
| POST   | `/api/v1/auth/login`  |

### Expenses

| Method | Endpoint                       | Access   |
| ------ | ------------------------------ | -------- |
| POST   | `/api/v1/expenses`             | Employee |
| GET    | `/api/v1/expenses/my-expenses` | Employee |
| GET    | `/api/v1/expenses/pending`     | Manager  |
| PATCH  | `/api/v1/expenses/:id`         | Manager  |

### Review Expense

Approve:

```json
{
  "status": "APPROVED"
}
```

Reject:

```json
{
  "status": "REJECTED",
  "rejectionReason": "Missing receipt"
}
```

## Environment Variables

1. Create a `.env` file inside the `config` directory.
2. Copy the variables from `.env.example`.
3. Fill in the required values (e.g. MongoDB connection string and JWT secret).

## Installation

Install dependencies:

```bash
npm install
```

Create the default manager account:

```bash
npm run seed
```

Manager credentials:

```text
Email: manager@gmail.com
Password: 12345678
```

Start the application:

```bash
npm start
```

## Docker

Build and run the application:

```bash
docker compose up --build
```

Stop the application:

```bash
docker compose down
```

## Project Structure

```text
src
├── config
├── controllers
├── middlewares
├── models
├── routes
├── utils
├── app.js
├── seed.js
└── server.js
```

## Assumptions & Trade-offs

- This repository contains only the backend implementation.
- MongoDB Atlas is used as the database.
- Authentication is implemented using JWT stored in HTTP-only cookies.
- Login and signup endpoints only return a success response. The authenticated user is retrieved through the `GET /api/v1/auth/me` endpoint, which serves as the single source of truth for the current user.
- Employees can only create and view their own expenses.
- Managers can review only pending expense requests.
