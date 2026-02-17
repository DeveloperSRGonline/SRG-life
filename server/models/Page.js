const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema({
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    title: { type: String, required: true, trim: true },
    content: { type: String, default: '' },
    isLocked: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Page', pageSchema);
