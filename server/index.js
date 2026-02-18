require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// Serve uploaded PDFs statically
app.use('/uploads', express.static(uploadsDir));

// Public routes
app.use('/api/documents', require('./routes/documents'));
app.use('/api/officers', require('./routes/officers'));
app.use('/api/org', require('./routes/org'));
app.use('/api/admin/auth', require('./routes/auth'));

// Admin routes (auth applied inside each router)
app.use('/api/admin/documents', require('./routes/admin/documents'));
app.use('/api/admin/officers', require('./routes/admin/officers'));
app.use('/api/admin/org', require('./routes/admin/org'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res
      .status(400)
      .json({ error: `File too large. Maximum size is ${process.env.MAX_FILE_SIZE_MB || 20}MB.` });
  }
  if (err.message === 'Only PDF files are allowed') {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`CR Stores API running on http://localhost:${PORT}`);
});
