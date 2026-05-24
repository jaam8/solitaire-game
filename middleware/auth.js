const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'solitaire-jwt-secret-change-in-prod';

function requireAuth(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Не авторизован' });
    }
    try {
        req.user = jwt.verify(header.slice(7), JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Недействительный токен' });
    }
}

module.exports = { requireAuth, JWT_SECRET };
