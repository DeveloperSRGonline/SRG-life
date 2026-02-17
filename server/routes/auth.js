const router = require('express').Router();
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const User = require('../models/User');
const auth = require('../middleware/auth');

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().optional(),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

function signToken(userId) {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '30d' });
}

router.post('/register', async (req, res) => {
    try {
        const data = registerSchema.parse(req.body);
        const exists = await User.findOne({ email: data.email });
        if (exists) return res.status(409).json({ error: 'Email already registered' });

        const user = await User.create({
            email: data.email,
            passwordHash: data.password,
            name: data.name || '',
        });
        const token = signToken(user._id);
        res.status(201).json({ token, user });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const data = loginSchema.parse(req.body);
        const user = await User.findOne({ email: data.email });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });

        const valid = await user.comparePassword(data.password);
        if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

        const token = signToken(user._id);
        res.json({ token, user });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/me', auth, async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json({ user });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
