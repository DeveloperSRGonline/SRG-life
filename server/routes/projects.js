const router = require('express').Router();
const { z } = require('zod');
const Project = require('../models/Project');
const State = require('../models/State');
const Workspace = require('../models/Workspace');
const auth = require('../middleware/auth');

router.use(auth);

const DEFAULT_STATES = [
    { name: 'Backlog', color: '#a3a3a3', group: 'backlog', position: 0 },
    { name: 'Todo', color: '#f59e0b', group: 'unstarted', position: 1 },
    { name: 'In Progress', color: '#3b82f6', group: 'started', position: 2 },
    { name: 'Done', color: '#22c55e', group: 'completed', position: 3 },
    { name: 'Cancelled', color: '#ef4444', group: 'cancelled', position: 4 },
];

const createSchema = z.object({
    workspaceId: z.string(),
    name: z.string().min(1),
    identifier: z.string().min(1).max(5),
    description: z.string().optional(),
    emoji: z.string().optional(),
});

router.get('/', async (req, res) => {
    try {
        const { workspaceId } = req.query;
        if (!workspaceId) return res.status(400).json({ error: 'workspaceId required' });
        const projects = await Project.find({ workspaceId }).sort({ createdAt: -1 });
        res.json({ projects });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = createSchema.parse(req.body);
        const workspace = await Workspace.findOne({ _id: data.workspaceId, ownerId: req.userId });
        if (!workspace) return res.status(404).json({ error: 'Workspace not found' });

        const project = await Project.create(data);
        await State.insertMany(DEFAULT_STATES.map(s => ({ ...s, projectId: project._id })));
        res.status(201).json({ project });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        if (err.code === 11000) return res.status(409).json({ error: 'Identifier already exists in this workspace' });
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ error: 'Project not found' });
        res.json({ project });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!project) return res.status(404).json({ error: 'Project not found' });
        res.json({ project });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
