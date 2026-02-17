const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
    identifier: { type: String, required: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    emoji: { type: String, default: '📁' },
}, { timestamps: true });

projectSchema.index({ workspaceId: 1, identifier: 1 }, { unique: true });

module.exports = mongoose.model('Project', projectSchema);
