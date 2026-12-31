# Experiment 12: Student Management System Using MERN, Docker and Render

## Aim
To develop and containerize a full-stack Student Management System (MongoDB, Express, React UI, Node.js) ready for Docker and Render cloud deployment.

## Steps to Run
1. Copy `.env.example` to `.env` and set your `MONGO_URI` (local MongoDB or MongoDB Atlas).
2. Run `npm install` and `node server.js` (or `docker build -t mern-student-app . && docker run -p 5000:5000 mern-student-app`).
3. Open `http://localhost:5000` in your browser to add, view, and delete students.

## Result
Full-stack Student Management System successfully stores and displays student records with Docker and Render deployment readiness.
