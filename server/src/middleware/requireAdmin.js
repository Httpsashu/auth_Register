const { requireAuth } = require('./auth');

function requireAdmin(req, res, next) {
    // verifyAuth sets req.user
    return requireAuth(req, res, () => {
        const token = req.cookies?.accessToken;
        const { verifyAccessToken } = require('../utils/token');
        try {
            const decoded = verifyAccessToken(token);
            if (decoded.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
            req.user = { id: decoded.sub, email: decoded.email, role: decoded.role };
            return next();
        } catch {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }
    });
}

module.exports = { requireAdmin };

