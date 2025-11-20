const express = require('express');
const path = require('path');
const { version } = require('../package.json');

const app = express();
const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'GitHub Actions Artifact Management Demo',
    environment: ENV,
    version: version,
    timestamp: new Date().toISOString(),
    build: process.env.GITHUB_RUN_NUMBER || 'local'
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    environment: ENV
  });
});

app.get('/api/info', (req, res) => {
  res.json({
    app: 'Artifact Management Demo',
    description: 'Demonstrates GitHub Actions artifact workflow',
    features: [
      'Build artifacts once',
      'Deploy to multiple environments',
      'Artifact versioning',
      'Environment-specific configs'
    ]
  });
});

// Serve static files after API routes
app.use(express.static(path.join(__dirname, 'public')));

// Error handling
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server (only if not testing)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${ENV} mode`);
  });
}

module.exports = app;