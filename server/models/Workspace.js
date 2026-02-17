const mongoose = require('mongoose');

const workspaceSchema = new mongoose.Schema({
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    logo: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Workspace', workspaceSchema);
