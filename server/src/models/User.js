const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: {
            type: String,
            required: true,
            unique: true,
            index: true,
            lowercase: true,
            trim: true,
        },
        phone: { type: String, required: true, trim: true },
        designation: { type: String, default: '' },

        role: { type: String, enum: ['user', 'admin'], default: 'user', index: true },

        passwordHash: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);



