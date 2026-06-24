# Pynker Backend Task

Backend REST API built with Node.js, Express, SQLite and JWT Authentication.

## Features

- User Registration
- User Login
- JWT Authentication
- Follow User
- Unfollow User
- View Followers

## Tech Stack

- Node.js
- Express.js
- SQLite
- JWT
- bcrypt

## Setup

Install dependencies

```bash
npm install
```

Run server

```bash
npm run dev
```

Server:

```
http://localhost:5000
```

## APIs

### Register

POST /api/auth/register


### Login

POST /api/auth/login


### Follow User

POST /api/users/:id/follow

Header:

Authorization: Bearer TOKEN


### Unfollow User

DELETE /api/users/:id/follow


### Get Followers

GET /api/users/:id/followers