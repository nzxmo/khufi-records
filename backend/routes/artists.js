const router = require('express').Router();
const pool = require('../db/pool');
const auth = require('../middleware/auth');

// GET all artists (public)
router.get('/', async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 100;
    const { rows } = await pool.query(
      'SELECT * FROM artists ORDER BY created_at DESC LIMIT $1', [limit]
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// GET single artist (public)
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM artists WHERE id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST create (admin only)
router.post('/', auth, async (req, res) => {
  const { name, genre, bio, image_url, instagram, spotify_id, streams } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO artists (name, genre, bio, image_url, instagram, spotify_id, streams)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [name, genre, bio, image_url, instagram, spotify_id, streams]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT update (admin only)
router.put('/:id', auth, async (req, res) => {
  const { name, genre, bio, image_url, instagram, spotify_id, streams } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE artists SET name=$1, genre=$2, bio=$3, image_url=$4, instagram=$5,
       spotify_id=$6, streams=$7 WHERE id=$8 RETURNING *`,
      [name, genre, bio, image_url, instagram, spotify_id, streams, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE (admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM artists WHERE id = $1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
