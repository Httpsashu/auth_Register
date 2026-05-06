const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { requireRole } = require('../middleware/requireRole');

const router = express.Router();

// Admin: list all users
router.get('/users', requireRole('admin'), async (req, res) => {
    const users = await User.find({}, { passwordHash: 0, __v: 0 }).sort({ createdAt: -1 });
    return res.json({ users });
});

// Admin: ensure admin exists (runs on demand or can be hit once)
router.post('/ensure-admin', requireRole('admin'), async (req, res) => {
    return res.json({ message: 'ok' });
});

module.exports = router;

