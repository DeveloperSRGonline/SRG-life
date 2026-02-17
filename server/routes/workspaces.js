const router = require('express').Router();
const { z } = require('zod');
const Workspace = require('../models/Workspace');
const auth = require('../middleware/auth');

router.use(auth);

const createSchema = z.object({
    name: z.string().min(1).max(100),
    slug: z.string().min(1).max(50).regex(/^[a-z0-9-]+$/),
    logo: z.string().optional(),
});

router.get('/', async (req, res) => {
    try {
        const workspaces = await Workspace.find({ ownerId: req.userId }).sort({ createdAt: -1 });
        res.json({ workspaces });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = createSchema.parse(req.body);
        const exists = await Workspace.findOne({ slug: data.slug });
        if (exists) return res.status(409).json({ error: 'Slug already taken' });
        const workspace = await Workspace.create({ ...data, ownerId: req.userId });
        res.status(201).json({ workspace });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/:slug', async (req, res) => {
    try {
        const workspace = await Workspace.findOne({ slug: req.params.slug, ownerId: req.userId });
        if (!workspace) return res.status(404).json({ error: 'Workspace not found' });
        res.json({ workspace });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
