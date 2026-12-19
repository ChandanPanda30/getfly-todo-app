
# GetFly To-Do App

A personal task management application built as part of my GetFly Technologies internship assignment.

## Features

- User registration and login
- Secure password hashing and JWT authentication
- Personal task management
- Create, edit and delete tasks
- Mark tasks as completed or reopen them
- Task priorities: Low, Medium and High
- Due dates and times
- Search and task filtering
- Profile management
- Password changing
- Light and dark themes
- User-specific task access

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
getfly-todo-app/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd getfly-todo-app
```

### 2. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

## Privacy and Security

- Passwords are hashed using bcryptjs.
- Authentication is handled using JSON Web Tokens.
- Protected routes require authentication.
- Task queries are restricted to the authenticated user's ID.
- Task updates and deletions verify task ownership on the backend.

## Author

Developed as part of the GetFly Technologies internship assignment.
