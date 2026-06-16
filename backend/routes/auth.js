const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db/pool');

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: 'Password required' });

  try {
    const { rows } = await pool.query('SELECT * FROM admins LIMIT 1');
    if (!rows.length) return res.status(401).json({ error: 'No admin configured' });

    const valid = await bcrypt.compare(password, rows[0].password_hash);
    if (!valid) return res.status(401).json({ error: 'Incorrect password' });

    const token = jwt.sign({ adminId: rows[0].id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/setup  — one-time admin setup
router.post('/setup', async (req, res) => {
  const { password, setupKey } = req.body;
  if (setupKey !== process.env.SETUP_KEY) return res.status(403).json({ error: 'Invalid setup key' });

  try {
    const { rows } = await pool.query('SELECT id FROM admins LIMIT 1');
    if (rows.length) return res.status(400).json({ error: 'Admin already configured' });

    const hash = await bcrypt.hash(password, 10);
    await pool.query('INSERT INTO admins (password_hash) VALUES ($1)', [hash]);
    res.json({ message: 'Admin created' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
