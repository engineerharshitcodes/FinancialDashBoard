# 💰 Finance Dashboard Backend

A role-based backend system for managing financial records and generating dashboard analytics.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* JWT-based authentication
* Role-based access control (RBAC)
* Roles:

  * **ADMIN** → Full access
  * **ANALYST** → View records & analytics
  * **VIEWER** → View dashboard only

---
## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT Authentication
* Bcrypt (password hashing)
  
---
Live API URL--> 
https://financialdashboard-1-d7o6.onrender.com
---

### 👥 User Management

* Admin can:

  * Create users
  * Assign roles
  * Activate/Deactivate users
  * Delete users

---

### 💳 Financial Records

* Create, update, delete records
* Fields:

  * Amount
  * Type (INCOME / EXPENSE)
  * Category
  * Date
  * Notes
* Features:

  * Filtering (type, category, date range)
  * Pagination

---

### 📊 Dashboard APIs

* Total Income
* Total Expense
* Net Balance
* Category-wise breakdown
* Monthly trends
* Recent activity

---


## 📁 Folder Structure

```
├── controllers
├── models
├── routes
├── middleware
├── utils
├── config
└── index.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone repo

```bash
git clone <your-repo-link>
cd project
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Setup `.env`

```
PORT=3000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

---

### 4️⃣ Run server

```bash
node index.js
```

---

## 🔑 API Endpoints

### Auth

* `POST /api/auth/login`

---

### Users (ADMIN)

* `POST /api/users`
* `GET /api/users`
* `PUT /api/users/:id/role`
* `PUT /api/users/:id/status`
* `DELETE /api/users/:id`

---

### Records

* `POST /api/records` (ADMIN)
* `GET /api/records` (ADMIN, ANALYST)
* `PUT /api/records/:id` (ADMIN)
* `DELETE /api/records/:id` (ADMIN)

---

### Dashboard

* `GET /api/dashboard/summary`
* `GET /api/dashboard/category`
* `GET /api/dashboard/monthly`
* `GET /api/dashboard/recent`

---

## 🔐 Role-Based Access

| Role    | Access              |
| ------- | ------------------- |
| ADMIN   | Full control        |
| ANALYST | Records + Dashboard |
| VIEWER  | Dashboard only      |

---

## 🧠 Key Concepts

* Separation of authentication & authorization
* Aggregation pipelines for analytics
* Scalable API design with filters & pagination

---

## 📌 Future Improvements

* Validation (Joi/Zod)
* API documentation (Postman)

---

## 👨‍💻 Author
Harshit Singhal
