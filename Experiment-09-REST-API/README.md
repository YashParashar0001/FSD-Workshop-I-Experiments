# Experiment 09: Developing a REST API Using Express and MongoDB

## Aim
To build a persistent RESTful API connecting Express.js with MongoDB using Mongoose ODM.

## Steps to Run
1. Copy `.env.example` to `.env` and set `MONGO_URI=mongodb://127.0.0.1:27017/abes_rest_api`.
2. Run `npm install` and `node server.js`.
3. Test CRUD endpoints at `http://localhost:5000/api/students`.

## Result
Data persists cleanly in MongoDB across server restarts via Express REST endpoints.
