const router = require('express').Router();
const { z } = require('zod');
const Cycle = require('../models/Cycle');
const Issue = require('../models/Issue');
const auth = require('../middleware/auth');

router.use(auth);

const createSchema = z.object({
    projectId: z.string(),
    name: z.string().min(1),
    description: z.string().optional(),
    startDate: z.string().nullable().optional(),
    endDate: z.string().nullable().optional(),
});

router.get('/', async (req, res) => {
    try {
        const { projectId } = req.query;
        if (!projectId) return res.status(400).json({ error: 'projectId required' });
        const cycles = await Cycle.find({ projectId }).sort({ startDate: -1 });
        const results = await Promise.all(cycles.map(async c => {
            const issueCount = await Issue.countDocuments({ cycleId: c._id });
            return { ...c.toObject(), issueCount };
        }));
        res.json({ cycles: results });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = createSchema.parse(req.body);
        const cycle = await Cycle.create(data);
        res.status(201).json({ cycle });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const cycle = await Cycle.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!cycle) return res.status(404).json({ error: 'Cycle not found' });
        res.json({ cycle });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Issue.updateMany({ cycleId: req.params.id }, { cycleId: null });
        await Cycle.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
