const router = require('express').Router();
const pool = require('../db/pool');
const auth = require('../middleware/auth');

// POST — public (contact form submission)
router.post('/', async (req, res) => {
  const { name, email, subject, message, type } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'Name, email, and message required' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO messages (name, email, subject, message, type) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, email, subject, message, type || 'GENERAL']
    );
    res.status(201).json({ message: 'Message received' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET all — admin only
router.get('/', auth, async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE — admin only
router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM messages WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
