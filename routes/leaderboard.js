const express = require('express');
const { db } = require('../db');

const router = express.Router();

router.get('/', (_req, res) => {
    const rows = db.prepare(`
        SELECT
            u.username,
            gl.duration_seconds,
            gl.moves_count,
            gl.played_at
        FROM game_logs gl
        JOIN users u ON u.id = gl.user_id
        WHERE gl.is_success = 1
          AND gl.id = (
              SELECT g2.id FROM game_logs g2
              WHERE g2.user_id = gl.user_id AND g2.is_success = 1
              ORDER BY g2.duration_seconds ASC, g2.id ASC
              LIMIT 1
          )
        ORDER BY gl.duration_seconds ASC
    `).all();

    res.json(rows);
});

module.exports = router;
