const mongoose = require('mongoose');

const extensionSchema = new mongoose.Schema({
    extension: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    context: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
    type: {
        type: String,
        enum: ['user', 'admin'],
        required: true
    },
    updatedBy: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

extensionSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Extension = mongoose.model('Extension', extensionSchema);

module.exports = Extension;