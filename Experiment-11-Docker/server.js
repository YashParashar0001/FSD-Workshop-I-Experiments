const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/dockerdb';

mongoose.connect(MONGO_URL)
  .then(() => console.log('Docker Node App connected to MongoDB'))
  .catch((err) => console.error(err));

const Item = mongoose.model('Item', new mongoose.Schema({ name: String }));

app.get('/', (req, res) => res.send('Dockerized Node.js + MongoDB App Running!'));

app.get('/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

app.post('/items', async (req, res) => {
  const item = await Item.create({ name: req.body.name || 'Sample Docker Item' });
  res.status(201).json(item);
});

app.listen(8080, () => console.log('App listening on port 8080'));
