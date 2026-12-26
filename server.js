const express = require('express');
const app = express();

// 1. Body-parsing middleware (must be registered BEFORE routes)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text({ type: ['text/*', 'application/xml', 'text/xml'] }));

// Optional GET route for quick browser/health checks
app.get('/', (req, res) => {
  res.status(200).json({ status: 'Server is running' });
});

// Main POST endpoint
app.post('/', (req, res) => {
  console.log('Content-Type:', req.headers['content-type']);
  console.log('Received POST body:', req.body);

  res.status(200).json({
    message: 'Reply for Requestor',
    received: req.body
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
