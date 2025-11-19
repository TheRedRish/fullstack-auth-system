import express from 'express';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
// import db from '../config/database.js';
// import { sendEmail } from '../services/email.js';

const router = express.Router();
const SALT_ROUNDS = 13;

// Signup
router.post('/api/auth/signup', async (req, res) => {
    try {
        const { name, email, password, password2 } = req.body;

        // if (!name || !email || !password) {
        //     return res.json({ error: 'All fields required' });
        // }

        // if (password.length < 6) {
        //     return res.json({ error: 'Password must be at least 6 characters' });
        // }

        // const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        // if (existing) {
        //     return res.json({ error: 'Email already registered' });
        // }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        // db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)')
        //     .run(name, email, hashedPassword);

        // await sendEmail(
        //     email,
        //     'Welcome to Our Platform!',
        //     `Hi ${name},\n\nThank you for signing up!\n\nBest regards,\nThe Team`
        // );

        req.session.user = {
            isAuthenticated: true,
            username: name,
            email: email
        }; //TODO Make into session handler

        res.send({ message: 'Account created successfully' });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).send({ error: 'Server error' });
    }
});

// Login
router.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

        // if (!user) {
        //     return res.json({ error: 'Invalid credentials' });
        // }

        // const valid = await bcrypt.compare(password, user.password);
        // if (!valid) {
        //     return res.json({ error: 'Invalid credentials' });
        // }

        // const sessionId = crypto.randomBytes(32).toString('hex');
        // const expiresAt = Date.now() + (24 * 60 * 60 * 1000);

        // db.prepare('INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)')
        //     .run(sessionId, user.id, expiresAt);

        // await sendEmail(
        //     email,
        //     'New Login Detected',
        //     `Hi ${user.name},\n\nNew login at ${new Date().toLocaleString()}\n\nBest regards,\nThe Team`
        // );

        req.session.user = {
            isAuthenticated: true,
            email: email
        }; //TODO Make into session handler get user data into session

        res.send({
            user: {
                // id: user.id,
                // name: user.name,
                email: email
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.json({ error: 'Server error' });
    }
});

// Logout
router.post('/api/auth/logout', (req, res) => {
    // const { sessionId } = req.body;

    // if (sessionId) {
    //     db.prepare('DELETE FROM sessions WHERE id = ?').run(sessionId);
    // }

    req.session.destroy();

    res.json({ message: 'Logged out' });
});

// Verify Session
router.post('/api/auth/verify-session', (req, res) => {
    // const { sessionId } = req.body;

    //     const session = db.prepare(`
    //     SELECT s.*, u.name, u.email 
    //     FROM sessions s
    //     JOIN users u ON s.user_id = u.id
    //     WHERE s.id = ? AND s.expires_at > ?
    //   `).get(sessionId, Date.now());

    if (req.session.user?.isAuthenticated) {
        res.send({
            user: {
                // id: session.user_id,
                // name: session.name,
                email: req.session.email
            },
            message: "Successfully logged in"
        });
    } else {
        res.send({ message: 'Invalid session' });
    }
});

// Forgot Password
router.post('/api/auth/forgot-password', async (req, res) => {
    // const { email } = req.body;

    // const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

    // if (user) {
    //     const resetToken = crypto.randomBytes(32).toString('hex');

    //     await sendEmail(
    //         email,
    //         'Password Reset Request',
    //         `Hi ${user.name},\n\nReset link: http://localhost:5173/reset?token=${resetToken}\n\nBest regards,\nThe Team`
    //     );
    // }

    res.json({ message: 'If email exists, reset link sent' });
});

export default router;