const router = require('express').Router();
const { z } = require('zod');
const State = require('../models/State');
const auth = require('../middleware/auth');

router.use(auth);

const createSchema = z.object({
    projectId: z.string(),
    name: z.string().min(1),
    color: z.string().optional(),
    group: z.enum(['backlog', 'unstarted', 'started', 'completed', 'cancelled']),
    position: z.number().optional(),
});

router.get('/', async (req, res) => {
    try {
        const { projectId } = req.query;
        if (!projectId) return res.status(400).json({ error: 'projectId required' });
        const states = await State.find({ projectId }).sort({ position: 1 });
        res.json({ states });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = createSchema.parse(req.body);
        const state = await State.create(data);
        res.status(201).json({ state });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const state = await State.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!state) return res.status(404).json({ error: 'State not found' });
        res.json({ state });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await State.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
