const { verifyAccessToken } = require('../utils/token');

function requireAuth(req, res, next) {
    try {
        const token = req.cookies?.accessToken;
        if (!token) return res.status(401).json({ message: 'Not authenticated' });

        const decoded = verifyAccessToken(token);
        req.user = {
            id: decoded.sub,
            email: decoded.email,
            name: decoded.name,
            phone: decoded.phone,
            role: decoded.role,
        };
        return next();
    } catch (e) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

module.exports = { requireAuth };

