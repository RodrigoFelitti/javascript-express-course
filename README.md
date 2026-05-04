# JavaScript & Express Course

Repository for following a course on JavaScript and Express - With some experimentations.

## About

A study project built with Node.js and Express, covering core backend concepts such as routing, middlewares, sessions, Mongoose models, EJS templating, and security (CSRF protection, Helmet).

## Tech Stack

- **Node.js** + **Express** — server and routing
- **MongoDB** + **Mongoose** — database and data modeling
- **EJS** — server-side templating engine
- **express-session** + **connect-mongo** — session management persisted in MongoDB
- **connect-flash** — flash messages
- **csurf** — CSRF protection
- **Helmet** — HTTP security headers
- **Webpack** + **Babel** — frontend bundling
- **nodemon** — development auto-restart

## Project Structure

```
├── server.js           # App entry point
├── routes.js           # Route definitions
├── src/
│   ├── controllers/    # Route handlers
│   ├── middlewares/    # Custom middlewares
│   ├── models/         # Mongoose schemas
│   └── views/          # EJS templates
├── public/             # Static files (served by Express)
├── frontend/           # Frontend source (bundled by Webpack)
└── webpack.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, or a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root with:

```
MONGO_URI=mongodb://localhost:27017/meucurso
PORT=3000
```

### Running

```bash
# Start the server (with nodemon)
npm start

# Build frontend assets (Webpack watch mode)
npm run dev
```

The server will be available at `http://localhost:3000`.
