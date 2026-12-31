require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_mgmt')
  .then(() => console.log('MongoDB Connected for Student Management System'))
  .catch((err) => console.error('DB Error:', err));

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true },
  name: { type: String, required: true },
  branch: { type: String, required: true },
  cgpa: { type: Number, required: true }
}));

app.get('/api/students', async (req, res) => {
  const list = await Student.find().sort({ _id: -1 });
  res.json(list);
});

app.post('/api/students', async (req, res) => {
  try {
    const created = await Student.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`MERN Student System running on port ${PORT}`));
