
# 🎬 MovieDex API

A scalable RESTful backend API for managing movie watchlists, built with Node.js, Express, PostgreSQL, Prisma ORM, and JWT authentication.

---

## ✨ Features

- User Authentication with JWT
- Secure Password Hashing with bcrypt
- Create and Manage Personal Watchlists
- Add / Remove Movies from Watchlists
- RESTful API Architecture
- PostgreSQL Database Integration
- Prisma ORM
- Request Validation with Zod
- Protected Routes with Middleware
- Modular Controller/Route Structure
- Centralized Error Handling
- Environment-based Configuration

---

## 🛠 Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT (JSON Web Token)
- Zod
- bcryptjs

---

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies
3. Configure environment variables
4. Run the development server

---

## 🧠 Architecture

This project follows a **modular MVC-inspired architecture**:

```bash
src/
│
├── controllers/   → Business logic
├── routes/        → API endpoints
├── middleware/    → Authentication & validation
├── validators/    → Request validation schemas
├── config/        → Database & environment setup
├── utils/         → Helper functions (JWT, etc.)
└── server.js      → Application entry point
````

### Request Flow

```bash
Client → Route → Middleware → Controller → Prisma → Database
```

---

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| POST   | `/auth/register` | Register a new user |
| POST   | `/auth/login`    | Login user          |
| POST   | `/auth/logout`   | Logout user         |

---

### 👤 Users

| Method | Endpoint     | Description    |
| ------ | ------------ | -------------- |
| GET    | `/users`     | Get all users  |
| GET    | `/users/:id` | Get user by ID |

---

### 🎬 Movies

| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| GET    | `/movies`     | Get all movies   |
| GET    | `/movies/:id` | Get single movie |
| POST   | `/movies`     | Create a movie   |

---

### 📌 Watchlist

| Method | Endpoint         | Description                 |
| ------ | ---------------- | --------------------------- |
| POST   | `/watchlist`     | Add movie to watchlist      |
| PUT    | `/watchlist/:id` | Update watchlist item       |
| DELETE | `/watchlist/:id` | Remove movie from watchlist |

---

## 📦 Example Request

### Register User

#### Request

```http
POST /auth/register
```

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456"
}
```

#### Response

```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "clx123abc",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt_token_here"
  }
}
```

---

## ⚙️ Installation

```bash
git clone https://github.com/cleancode-d/moviedex-api.git

cd moviedex-api

npm install
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=your_postgresql_database_url
NODE_ENV=development
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
PORT=5000
```

---

## ▶️ Run Development Server

```bash
npm run dev
```

---

## 📁 Project Structure

```bash
moviedex-api/
│
├── prisma/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── validators/
│   └── server.js
│
├── package.json
├── .env
└── README.md
```

---

## 🔮 Future Improvements

* Movie ratings and reviews
* Recommendation system
* Redis caching
* Swagger/OpenAPI documentation
* Unit & integration testing
* CI/CD pipeline
* Pagination & filtering
* Search functionality

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Author

Built by [cleancode-d](https://github.com/cleancode-d)

```
```
