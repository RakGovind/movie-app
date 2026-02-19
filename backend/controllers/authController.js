const pool = require('../config/db');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const jwt = require('jsonwebtoken');

exports.signup = async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const uid = uuidv4();

    const result = await pool.query(
      `INSERT INTO users (uid, username, email, password, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING uid, username, email`,
      [uid, username, email, hashedPassword, phone || null]
    );

    res.status(201).json({
      message: 'User created successfully',
      user: result.rows[0],
      redirect: '/login'
    });
  } catch (error) {
    console.error('Signup error:', error);

    if (error.code === '23505') {
      return res.status(400).json({ error: 'User already exists' });
    }

    if (error.code === 'ENOTFOUND' || (error.message || '').includes('getaddrinfo')) {
      return res.status(503).json({ error: 'Database unreachable. Check DATABASE_URL in backend/.env and that your Aiven host is valid.' });
    }

    res.status(500).json({ error: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;

    if (!emailOrUsername || !password) {
      return res.status(400).json({ error: 'Email/username and password are required' });
    }

    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 OR username = $1',
      [emailOrUsername]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { uid: user.uid, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        uid: user.uid,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);

    if (error.code === 'ENOTFOUND' || (error.message || '').includes('getaddrinfo')) {
      return res.status(503).json({ error: 'Database unreachable. Check DATABASE_URL in backend/.env and that your Aiven host is valid.' });
    }

    res.status(500).json({ error: 'Server error during login' });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT uid, username, email, phone, created_at FROM users WHERE uid = $1',
      [req.user.uid]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ error: 'Server error fetching profile' });
  }
};
