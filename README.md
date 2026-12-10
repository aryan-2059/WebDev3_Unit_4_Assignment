# Lab 4 - Secure Connect and Communication Platform

A Node.js and Express backend with JWT authentication, bcrypt password hashing, protected Notes CRUD API, EventEmitter logging, and Socket.IO real-time chat.

## Setup

```bash
npm install
```

## Run

```bash
node server.js
```

Server runs on `http://localhost:5000`.

## Endpoints

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Log in and receive a JWT token
- `GET /api/notes` - Get all notes for the authenticated user
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note
