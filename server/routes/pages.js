const router = require('express').Router();
const { z } = require('zod');
const Page = require('../models/Page');
const auth = require('../middleware/auth');

router.use(auth);

const createSchema = z.object({
    projectId: z.string(),
    title: z.string().min(1),
    content: z.string().optional(),
});

router.get('/', async (req, res) => {
    try {
        const { projectId } = req.query;
        if (!projectId) return res.status(400).json({ error: 'projectId required' });
        const pages = await Page.find({ projectId }).sort({ updatedAt: -1 });
        res.json({ pages });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = createSchema.parse(req.body);
        const page = await Page.create(data);
        res.status(201).json({ page });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const page = await Page.findById(req.params.id);
        if (!page) return res.status(404).json({ error: 'Page not found' });
        res.json({ page });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const page = await Page.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!page) return res.status(404).json({ error: 'Page not found' });
        res.json({ page });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Page.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
