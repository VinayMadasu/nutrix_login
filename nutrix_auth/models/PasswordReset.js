// models/PasswordReset.js
// Purpose: store hashed OTP with expiry; never store OTP in plaintext
const { Schema, model } = require('mongoose');

const resetSchema = new Schema(
    {
        email: { type: String, required: true, lowercase: true, index: true },
        otpHash: { type: String, required: true },
        expiresAt: { type: Date, required: true },
        attempts: { type: Number, default: 0 } // simple brute-force control
    },
    { timestamps: true }
);

module.exports = model('PasswordReset', resetSchema);
