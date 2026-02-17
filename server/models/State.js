const mongoose = require('mongoose');

const stateSchema = new mongoose.Schema({
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    name: { type: String, required: true, trim: true },
    color: { type: String, default: '#6b7280' },
    group: {
        type: String,
        enum: ['backlog', 'unstarted', 'started', 'completed', 'cancelled'],
        required: true,
    },
    position: { type: Number, default: 0 },
}, { timestamps: true });

stateSchema.index({ projectId: 1, position: 1 });

module.exports = mongoose.model('State', stateSchema);
