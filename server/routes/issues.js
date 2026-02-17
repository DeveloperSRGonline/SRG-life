const router = require('express').Router();
const { z } = require('zod');
const Issue = require('../models/Issue');
const State = require('../models/State');
const Project = require('../models/Project');
const auth = require('../middleware/auth');

router.use(auth);

const createSchema = z.object({
    projectId: z.string(),
    title: z.string().min(1),
    description: z.string().optional(),
    priority: z.enum(['urgent', 'high', 'medium', 'low', 'none']).optional(),
    stateId: z.string().optional(),
    cycleId: z.string().nullable().optional(),
    moduleId: z.string().nullable().optional(),
    parentId: z.string().nullable().optional(),
    dueDate: z.string().nullable().optional(),
    sortOrder: z.number().optional(),
});

router.get('/', async (req, res) => {
    try {
        const { projectId, stateId, cycleId, moduleId, priority } = req.query;
        if (!projectId) return res.status(400).json({ error: 'projectId required' });

        const filter = { projectId };
        if (stateId) filter.stateId = stateId;
        if (cycleId) filter.cycleId = cycleId;
        if (moduleId) filter.moduleId = moduleId;
        if (priority) filter.priority = priority;

        const issues = await Issue.find(filter)
            .populate('stateId')
            .sort({ sortOrder: 1, createdAt: -1 });
        res.json({ issues });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const data = createSchema.parse(req.body);
        const project = await Project.findById(data.projectId);
        if (!project) return res.status(404).json({ error: 'Project not found' });

        if (!data.stateId) {
            const defaultState = await State.findOne({ projectId: data.projectId, group: 'unstarted' });
            if (defaultState) data.stateId = defaultState._id;
        }

        const lastIssue = await Issue.findOne({ projectId: data.projectId }).sort({ sequenceId: -1 });
        const sequenceId = lastIssue ? lastIssue.sequenceId + 1 : 1;

        const issue = await Issue.create({
            ...data,
            workspaceId: project.workspaceId,
            sequenceId,
            descriptionText: (data.description || '').replace(/<[^>]*>/g, ''),
        });

        const populated = await issue.populate('stateId');
        res.status(201).json({ issue: populated });
    } catch (err) {
        if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors });
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id).populate('stateId');
        if (!issue) return res.status(404).json({ error: 'Issue not found' });
        res.json({ issue });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('stateId');
        if (!issue) return res.status(404).json({ error: 'Issue not found' });
        res.json({ issue });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Issue.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
