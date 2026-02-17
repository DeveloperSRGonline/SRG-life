const mongoose = require('mongoose');

const cycleSchema = new mongoose.Schema({
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Cycle', cycleSchema);
