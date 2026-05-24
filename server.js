const express = require('express');
const path = require('path');
const { initDb } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

initDb();

app.use(express.json());
app.use(express.static(__dirname));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/games', require('./routes/games'));
app.use('/api/leaderboard', require('./routes/leaderboard'));

app.get('/leaderboard', (_req, res) => {
    res.sendFile(path.join(__dirname, 'leaderboard.html'));
});

app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
});
