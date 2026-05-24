const express = require('express');
const { db } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/result', requireAuth, (req, res) => {
    const { is_success, moves_count, duration_seconds } = req.body;

    if (
        typeof is_success !== 'boolean' ||
        !Number.isInteger(moves_count) || moves_count < 0 ||
        !Number.isInteger(duration_seconds) || duration_seconds < 0
    ) {
        return res.status(400).json({ error: 'Неверные данные' });
    }

    db.prepare(
        'INSERT INTO game_logs (user_id, is_success, moves_count, duration_seconds) VALUES (?, ?, ?, ?)'
    ).run(req.user.id, is_success ? 1 : 0, moves_count, duration_seconds);

    res.json({ ok: true });
});

module.exports = router;
