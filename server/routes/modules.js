const router = require('express').Router();
const { z } = require('zod');
const Module = require('../models/Module');
const Issue = require('../models/Issue');
const auth = require('../middleware/auth');

router.use(auth);

const createSchema = z.object({
    projectId: z.string(),
    name: z.string().min(1),
    description: z.string().optional(),
    startDate: z.string().nullable().optional(),
    targetDate: z.string().nullable().optional(),
    status: z.enum(['backlog', 'planned', 'in-progress', 'paused', 'completed', 'cancelled']).optional(),
});

router.get('/', async (req, res) => {
    try {
        const { projectId } = req.query;
        if (!projectId) return res.status(400).json({ error: 'projectId required' });
        const modules = await Module.find({ projectId }).sort({ createdAt: -1 });
        const results = await Promise.all(modules.map(async m => {
            const issueCount = await Issue.countDocuments({ moduleId: m._id });
            return { ...m.toObject(), issueCount };
        }));
        res.json({ modules: results });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = createSchema.parse(req.body);
        const mod = await Module.create(data);
        res.status(201).json({ module: mod });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const mod = await Module.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!mod) return res.status(404).json({ error: 'Module not found' });
        res.json({ module: mod });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Issue.updateMany({ moduleId: req.params.id }, { moduleId: null });
        await Module.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
