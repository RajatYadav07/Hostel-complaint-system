
# 📌 Hostel-complaint-system

## 📖 Project Overview
This is a basic full-stack web application built using Node.js, Express.js, HTML, CSS, and JavaScript.  
The system allows users to submit complaints and enables admin to manage and update complaint status.

This project uses in-memory storage (JavaScript arrays) instead of a database.

---

## 🚀 Features

### 👤 User Side
- Submit Complaint
- Enter Name, Email, Title, Description
- Instant Submission Confirmation

### 🛠 Admin Side
- View All Complaints
- Mark Complaint as Resolved
- Delete Complaint

---

## 🧱 Tech Stack
- Frontend → HTML, CSS, JavaScript  
- Backend → Node.js, Express.js  
- Storage → In-Memory Array (No Database)  

---

## 📂 Project Structure
Pep class Project
│
├── server.js
├── package.json
│
└── public
    ├── index.html
    ├── dashboard.html
    ├── admin.html
    ├── style.css
    ├── script.js
    ├── admin.js
    └── user.js

---

## ⚙ Installation & Setup

### 1️⃣ Clone Repository
git clone <your-repo-link>

---

### 2️⃣ Install Dependencies
npm install

---

### 3️⃣ Run Server
node server.js

---

## 🌐 Access Application

### User Panel
http://localhost:3000/index.html

### Admin Dashboard
http://localhost:3000/dashboard.html

---

## 🔄 API Endpoints

Method | Endpoint | Description
--- | --- | ---
GET | /complaints | Get all complaints
POST | /complaints | Add new complaint
PUT | /complaints/:id | Update complaint status
DELETE | /complaints/:id | Delete complaint

---

## ⚠ Limitations
- Data is stored in memory  
- Data will be lost when server restarts  
- No authentication implemented  

---

## 🔮 Future Improvements
- Database Integration (MongoDB / MySQL)
- Admin Login Authentication
- Email Notifications
- Search and Filter Complaints
- UI Enhancements

---

## 👨‍💻 Author
Developed as a Mini Project for learning Full Stack Development using Node.js and Express.js.

---

## 📜 License
This project is for educational purposes only.
