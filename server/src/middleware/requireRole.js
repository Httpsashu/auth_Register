const { requireAuth } = require('./auth');

function requireRole(role) {
    return (req, res, next) => {
        // First ensure user is authenticated
        requireAuth(req, res, () => {
            // req.user.role is not present in middleware; we’ll attach it in requireRole via token
            // Re-verify and pull role from token
            const { verifyAccessToken } = require('../utils/token');
            try {
                const token = req.cookies?.accessToken;
                const decoded = verifyAccessToken(token);
                const userRole = decoded.role;
                if (userRole !== role) return res.status(403).json({ message: 'Forbidden' });
                req.user = { id: decoded.sub, email: decoded.email, role: userRole };
                return next();
            } catch (e) {
                return res.status(401).json({ message: 'Invalid or expired token' });
            }
        });
    };
}

module.exports = { requireRole };

