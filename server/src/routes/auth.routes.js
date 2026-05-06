const express = require('express');
const bcrypt = require('bcryptjs');
const { z } = require('zod');

const User = require('../models/User');
const {
    signAccessToken,
    signRefreshToken,
    verifyAccessToken,
    verifyRefreshToken,
} = require('../utils/token');


const router = express.Router();

const registerSchema = z.object({
    name: z.string().min(2).max(120).trim(),
    email: z.string().email().max(255),
    phone: z.string().min(8).max(30).trim(),
    designation: z.string().max(120).trim().optional().or(z.literal('')),
    password: z.string().min(8).max(128),
});


const loginSchema = z.object({
    email: z.string().email().max(255),
    password: z.string().min(8).max(128),
});


function setAuthCookies(res, { accessToken, refreshToken }) {
    const isProd = process.env.NODE_ENV === 'production';

    res.cookie('accessToken', accessToken, {
        httpOnly: true,
        secure: isProd && String(process.env.COOKIE_SECURE) === 'true',
        sameSite: 'lax',
        maxAge: 15 * 60 * 1000,
    });

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: isProd && String(process.env.COOKIE_SECURE) === 'true',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
}

router.post('/register', async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.issues[0].message });

    const { name, email, phone, designation, password } = parsed.data;

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already in use' });

    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const user = await User.create({
        name,
        email,
        phone,
        designation: designation || '',
        passwordHash,
        role: 'user',
    });


    const accessToken = signAccessToken({ sub: user._id.toString(), email: user.email, role: user.role });
    const refreshToken = signRefreshToken({ sub: user._id.toString(), email: user.email, role: user.role });


    setAuthCookies(res, { accessToken, refreshToken });

    return res.status(201).json({
        message: 'Registered successfully',
        user: { id: user._id, email: user.email, name: user.name, phone: user.phone },
    });
});



router.post('/login', async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.issues[0].message });

    const { email, password } = parsed.data;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = signAccessToken({ sub: user._id.toString(), email: user.email, role: user.role });
    const refreshToken = signRefreshToken({ sub: user._id.toString(), email: user.email, role: user.role });

    setAuthCookies(res, { accessToken, refreshToken });

    return res.json({ message: 'Logged in', user: { id: user._id, email: user.email, name: user.name, phone: user.phone } });
});


router.post('/logout', async (req, res) => {
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    return res.json({ message: 'Logged out' });
});

router.get('/me', async (req, res) => {
    // Prefer access token; if expired, try refresh.
    const accessToken = req.cookies?.accessToken;
    const refreshToken = req.cookies?.refreshToken;

    async function buildUserFromSub(sub) {
        const user = await User.findById(sub).select('name email phone designation role');
        if (!user) return null;

        return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            phone: user.phone,
            designation: user.designation || '',
            role: user.role,
        };
    }

    try {
        if (accessToken) {
            const decoded = verifyAccessToken(accessToken);
            const user = await buildUserFromSub(decoded.sub);
            if (!user) return res.status(401).json({ message: 'Not authenticated' });
            return res.json({ user });
        }
    } catch (_) {
        // access token invalid/expired -> try refresh
    }

    try {
        if (!refreshToken) return res.status(401).json({ message: 'Not authenticated' });

        const decoded = verifyRefreshToken(refreshToken);

        // rotate access token (payload minimal/consistent)
        const accessTokenNew = signAccessToken({
            sub: decoded.sub,
            email: decoded.email,
            role: decoded.role,
        });

        res.cookie('accessToken', accessTokenNew, {
            httpOnly: true,
            secure:
                process.env.NODE_ENV === 'production' && String(process.env.COOKIE_SECURE) === 'true',
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
        });

        const user = await buildUserFromSub(decoded.sub);
        if (!user) return res.status(401).json({ message: 'Not authenticated' });

        return res.json({
            user,
        });

    } catch (e) {
        return res.status(401).json({ message: 'Not authenticated' });
    }
});



module.exports = router;

