require('dotenv').config();
const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Routing
const routes = require('./routes');
app.use('/', routes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

