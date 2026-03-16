# Secure Messaging Prototype

## Overview

This project is a **secure real-time messaging prototype** built with a modern full-stack JavaScript architecture. It demonstrates how encrypted authentication, real-time communication, and file sharing can be implemented in a messaging system.

The application allows users to register, authenticate securely, and exchange messages in real time using WebSockets.

This project was developed as a **learning and prototype system** to understand secure messaging architecture and full-stack development.

---

## Features

### Authentication & Security

* Password hashing using **bcrypt**
* **JWT-based authentication**
* Middleware-protected API routes
* Single device session control using tokens
* Secure login and registration flow

### Real-Time Messaging

* Real-time communication using **Socket.IO**
* Live message updates between users
* Persistent message storage in the database

### File Upload Support

* Image/file uploads supported
* Uploaded files stored in server storage
* File messages delivered through the messaging system

### User System

* User registration
* User login
* User list retrieval
* User-to-user messaging

---

## Tech Stack

### Frontend

* React
* Vite
* Axios
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO
* JWT Authentication
* Bcrypt

### Database

* MongoDB

---

## Project Structure

```
secure-messaging-prototype
│
├── MessageAppFrontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── socket.js
│   │
│   └── vite.config.js
│
├── messenger1-backend
│   ├── config
│   │   └── db.js
│   │
│   ├── models
│   │   ├── user.js
│   │   └── message.js
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── messageRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── userRoutes.js
│   │
│   ├── middleware
│   │   ├── authMiddleware.js
│   │   └── uploads.js
│   │
│   └── server.js
│
└── .gitignore
```

---

## Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/akshaykumar022304-ui/secure-messaging-prototype.git
cd secure-messaging-prototype
```

---

### 2. Install Backend Dependencies

```
cd messenger1-backend
npm install
```

Create a `.env` file in the backend folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```
npm start
```

---

### 3. Install Frontend Dependencies

```
cd MessageAppFrontend
npm install
```

Run the frontend development server:

```
npm run dev
```

---

## How the System Works

1. Users register or log in.
2. The server verifies credentials and returns a **JWT token**.
3. The frontend stores the token and includes it in authenticated API requests.
4. WebSocket connections are established using **Socket.IO**.
5. Messages are transmitted instantly between users and stored in the database.

---

## Security Concepts Demonstrated

* Password hashing with bcrypt
* Token-based authentication using JWT
* Protected API routes with authentication middleware
* Secure session handling
* Server-side message persistence

---

## Future Improvements

* End-to-end encryption for messages
* Message read receipts
* Group chats
* Typing indicators
* Push notifications
* Message search
* Cloud file storage integration

---

## Author

**Akshay Kumar**

GitHub:
https://github.com/akshaykumar022304-ui

---

## License

This project is for **educational and prototype purposes**.
