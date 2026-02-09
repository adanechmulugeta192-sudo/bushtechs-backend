const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('BushTechs Backend is running!');
});

// The API route that was missing
app.get('/api/info', (req, res) => {
  res.json({ 
    company: "BushTechs", 
    status: "Active",
    message: "Digital Innovation in progress" 
  });
});

module.exports = app;