const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function seedAdminIfNeeded() {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        // Admin seeding is optional; skip if env vars not provided.
        return;
    }

    const existing = await User.findOne({ email });
    if (existing) return;

    const passwordHash = await bcrypt.hash(password, 12);
    await User.create({
        name: 'Admin',
        email,
        phone: '0000000000',
        designation: 'Admin',
        role: 'admin',
        passwordHash,
    });

    console.log('Admin seeded:');
}

module.exports = { seedAdminIfNeeded };

