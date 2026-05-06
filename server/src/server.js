const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');

const connectDB = require('./utils/connectDB');
const authRoutes = require('./routes/auth.routes');
const adminRoutes = require('./routes/admin.routes');
const { requireAuth } = require('./middleware/auth');


dotenv.config();

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));

app.use(
    cors({
        origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
        credentials: true,
    })
);

app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 200,
        standardHeaders: true,
        legacyHeaders: false,
    })
);

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/protected', requireAuth, (req, res) => {
    res.json({ ok: true, user: { id: req.user.id, email: req.user.email } });
});


const PORT = process.env.PORT || 5000;

const { seedAdminIfNeeded } = require('./utils/seedAdmin');

connectDB()
    .then(async () => {
        await seedAdminIfNeeded();
        app.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`);
        });
    })

    .catch((err) => {
        console.error('DB connection failed:', err);
        process.exit(1);
    });

