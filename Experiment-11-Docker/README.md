# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Aim
To containerize a Node.js Express application alongside a MongoDB container using `Dockerfile` and `docker-compose.yml`.

## Steps to Run
1. Navigate to `Experiment-11-Docker/`
2. Run `docker compose up --build -d`
3. Visit `http://localhost:8080/items` to verify containerized Node + MongoDB communication.

## Result
Both `node-app` and `mongo-db` containers built and communicated over a shared Docker bridge network.
