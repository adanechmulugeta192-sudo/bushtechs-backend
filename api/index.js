const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('BushTechs Backend is running!');
});

// A test route for your website to call
app.get('/api/info', (req, res) => {
  res.json({ 
    company: "BushTechs", 
    status: "Active",
    message: "Digital Innovation in progress" 
  });
});

module.exports = app;