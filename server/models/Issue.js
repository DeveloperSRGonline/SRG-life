const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
    sequenceId: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    descriptionText: { type: String, default: '' },
    priority: {
        type: String,
        enum: ['urgent', 'high', 'medium', 'low', 'none'],
        default: 'none',
    },
    stateId: { type: mongoose.Schema.Types.ObjectId, ref: 'State' },
    cycleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Cycle', default: null },
    moduleId: { type: mongoose.Schema.Types.ObjectId, ref: 'Module', default: null },
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Issue', default: null },
    dueDate: { type: Date, default: null },
    sortOrder: { type: Number, default: 65535 },
}, { timestamps: true });

issueSchema.index({ projectId: 1, sequenceId: 1 }, { unique: true });
issueSchema.index({ projectId: 1, stateId: 1 });
issueSchema.index({ projectId: 1, cycleId: 1 });
issueSchema.index({ projectId: 1, moduleId: 1 });

module.exports = mongoose.model('Issue', issueSchema);
