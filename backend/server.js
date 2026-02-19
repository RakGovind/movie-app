require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const initDb = require('./config/initDb');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Start server even if DB is unreachable (e.g. ENOTFOUND); auth will return clear errors
initDb()
  .then(() => console.log('Users table ready'))
  .catch((err) => {
    console.warn('Database not ready:', err.message);
    console.warn('Update DATABASE_URL in backend/.env with a valid Aiven or local PostgreSQL URL. Signup/login will fail until then.');
  });

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
