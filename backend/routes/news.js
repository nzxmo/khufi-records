const router = require('express').Router();
const pool = require('../db/pool');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 100;
    const { rows } = await pool.query('SELECT * FROM news ORDER BY published_at DESC LIMIT $1', [limit]);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM news WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', auth, async (req, res) => {
  const { title, excerpt, content, category, featured, image_url } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO news (title, excerpt, content, category, featured, image_url)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [title, excerpt, content, category, featured || false, image_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', auth, async (req, res) => {
  const { title, excerpt, content, category, featured, image_url } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE news SET title=$1, excerpt=$2, content=$3, category=$4, featured=$5, image_url=$6
       WHERE id=$7 RETURNING *`,
      [title, excerpt, content, category, featured, image_url, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM news WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
