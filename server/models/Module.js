const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema({
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    startDate: { type: Date, default: null },
    targetDate: { type: Date, default: null },
    status: {
        type: String,
        enum: ['backlog', 'planned', 'in-progress', 'paused', 'completed', 'cancelled'],
        default: 'planned',
    },
}, { timestamps: true });

module.exports = mongoose.model('Module', moduleSchema);
