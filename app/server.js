const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Serve static files from public directory

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/submit-form', (req, res) => {
  const { name, email, country, message, newsletter } = req.body;
  
  // Simple validation
  if (!name || !email) {
    return res.status(400).json({ 
      success: false, 
      message: 'Name and email are required fields' 
    });
  }

  // Process form data (in a real app, you'd save to database)
  console.log('Form submitted:', { name, email, country, message, newsletter });
  
  res.json({ 
    success: true, 
    message: 'Form submitted successfully!',
    data: { name, email, country, message, newsletter: !!newsletter }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;
