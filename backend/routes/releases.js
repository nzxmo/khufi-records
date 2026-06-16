// routes/releases.js
const router = require('express').Router();
const pool = require('../db/pool');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 100;
    const { rows } = await pool.query('SELECT * FROM releases ORDER BY created_at DESC LIMIT $1', [limit]);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM releases WHERE id=$1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', auth, async (req, res) => {
  const { title, artist_id, artist_name, type, cover_url, year, spotify_url, apple_url, boomplay_url, plays, tracks } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO releases (title, artist_id, artist_name, type, cover_url, year, spotify_url, apple_url, boomplay_url, plays, tracks)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *`,
      [title, artist_id, artist_name, type, cover_url, year, spotify_url, apple_url, boomplay_url, plays, tracks]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', auth, async (req, res) => {
  const { title, artist_id, artist_name, type, cover_url, year, spotify_url, apple_url, boomplay_url, plays, tracks } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE releases SET title=$1, artist_id=$2, artist_name=$3, type=$4, cover_url=$5,
       year=$6, spotify_url=$7, apple_url=$8, boomplay_url=$9, plays=$10, tracks=$11
       WHERE id=$12 RETURNING *`,
      [title, artist_id, artist_name, type, cover_url, year, spotify_url, apple_url, boomplay_url, plays, tracks, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM releases WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
