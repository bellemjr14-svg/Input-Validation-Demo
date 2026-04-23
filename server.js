const express = require('express');
const { validateRegistration } = require('./validationMiddleware');
const app = express();

// Enable JSON parsing middleware
app.use(express.json());

const PORT = 3000;

// Demo API Route
app.post('/register', validateRegistration, (req, res) => {
  const { name, email } = req.body;
  // If all validations pass
  res.json({ message: 'Registration successful', data: { name, email } });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});