# 📝 Notes App (Full Stack)

A full-stack Notes Management application with:

* 📦 **Frontend**: React (inside `client/notes`)
* ⚙️ **Backend**: Node.js + Express (inside `server`)
* 🗄️ **Database**: MongoDB

---

## 📁 Folder Structure

```
Notes-app/
│
├── client/
│   └── notes/        # React App
│
├── server/           # Backend (Node + Express)
│
└── README.md
```

---

## 🚀 How to Run This Project

---

# 🔧 1. Clone Repository

```bash
git clone <your-repo-url>
cd Notes-app
```

---

# ⚙️ 2. Setup Backend (Server)

## 👉 Go to server folder

```bash
cd Server
```

---

## 👉 Install dependencies

```bash
npm install
```

---

## 👉 Create `.env` file

Inside `Server/` folder, create a file:

```
.env
```

Add this:

```
DB_URL=your_mongodb_connection_string

```

👉 Example:

```
DB_URL=mongodb://127.0.0.1:27017/notes-app

```

---

## 👉 Start backend server

```bash
npm start
```

👉 Server will run on:

```
http://localhost:3000
```

---

# 💻 3. Setup Frontend (React)

## 👉 Go to client folder

```bash
cd ../Client/notes
```

---

## 👉 Install dependencies

```bash
npm install
```

---

## 👉 Start frontend

```bash
npm run dev
```

👉 App will run on:

```
http://localhost:5173
```

---

# 🔗 API Base URL

Make sure frontend is calling:

```
http://localhost:3000/api/notes
```

---

# 🧪 Example API Usage

```
/api/notes?search=meeting&tag=work&sort=latest
```

---

# ⚠️ Important Notes

* Backend must be running before frontend
* MongoDB should be running locally or use cloud (MongoDB Atlas)
* `.env` file is not pushed to GitHub for security

---

# ✨ Features

* ➕ Add Notes
* ✏️ Edit Notes
* ❌ Delete Notes
* 🔍 Search Notes
* 🏷️ Filter by Tags
* 🔄 Sort Notes





---
