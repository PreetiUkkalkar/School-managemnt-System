# 🎓 School Management System (MERN Stack)

A full-stack School Management System built using the MERN stack (MongoDB, Express, React, Node.js). This application allows you to manage student data with full CRUD functionality and authentication.

---

## 🌐 Live Demo

* 🚀 Frontend (Vercel):
  👉 https://school-managemnt-system-5jxk.vercel.app/

* ⚙️ Backend (Render):
  👉 https://school-backend-qtla.onrender.com

---

## 🚀 Features

* ➕ Add new students
* 📋 View all students
* 🔍 View individual student details
* ✏️ Update student information
* ❌ Delete students
* 🔐 Student login system
* 🌐 RESTful API integration

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* CSS / Tailwind (if used)

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

### Hosting

* Vercel (Frontend)
* Render (Backend)

---

## 📁 Project Structure

```bash
school-management/
│
├── client/        # React frontend
├── server/        # Node.js backend
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── config/
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone the Repository

```bash
git clone https://github.com/preeti-ukkalkar/school-management.git
cd school-management
```

---

### 🔹 2. Setup Backend

```bash
cd server
npm install
```

#### Create a `.env` file in `/server`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

#### Run backend

```bash
node server.js
```

Backend will run on:

```
http://localhost:5000
```

---

### 🔹 3. Setup Frontend

```bash
cd client
npm install
```

#### Update API base URL

```js
baseURL: "https://school-backend-qtla.onrender.com/api"
```

OR for local development:

```js
baseURL: "http://localhost:5000/api"
```

#### Run frontend

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

| Method | Endpoint            | Description        |
| ------ | ------------------- | ------------------ |
| POST   | /api/students       | Add student        |
| GET    | /api/students       | Get all students   |
| GET    | /api/students/:id   | Get single student |
| PUT    | /api/students/:id   | Update student     |
| DELETE | /api/students/:id   | Delete student     |
| POST   | /api/students/login | Student login      |

---

## ⚠️ Note

* Render free tier may cause **cold starts (delay)**
* First request may take time if backend is inactive
* Use tools like **UptimeRobot** to keep backend awake

 ## 🔐 Demo Credentials

### Admin Login
Email: admin@test.com  
Password: 123456

> ⚠️ For demo purposes only.

---

## 📌 Future Improvements

* Admin dashboard
* Role-based authentication
* File/image upload
* Pagination & search
* UI improvements

---

## 👨‍💻 Author

**Preeti Ukkalkar**
GitHub: https://github.com/preeti-ukkalkar

---
