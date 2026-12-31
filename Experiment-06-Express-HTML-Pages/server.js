const express = require('express');
const path = require('path');
const app = express();

const publicDir = path.join(__dirname, 'public');

app.get('/', (req, res) => res.sendFile(path.join(publicDir, 'home.html')));
app.get('/about', (req, res) => res.sendFile(path.join(publicDir, 'about.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(publicDir, 'contact.html')));

app.use((req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1><a href="/">Go Home</a>');
});

app.listen(3000, () => console.log('HTML Server running on http://localhost:3000'));
