// models/User.js
// Purpose: store user credentials with hashed password
const { Schema, model } = require('mongoose');

const userSchema = new Schema(
    {
        email: { type: String, unique: true, required: true, lowercase: true, index: true },
        passwordHash: { type: String, required: true }
    },
    { timestamps: true }
);

module.exports = model('User', userSchema);
