const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;

  // Validate Required Fields
  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: name, email, password'
    });
  }

  // Email Format Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format'
    });
  }

  // Password Length Validation
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long'
    });
  }

  // If all validations pass, proceed to next middleware/route handler
  next();
};

module.exports = { validateRegistration };