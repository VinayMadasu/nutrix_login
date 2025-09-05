// routes/auth.js
// Purpose: implement request-reset, verify-otp, and reset-password endpoints.

const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/user');
const PasswordReset = require('../models/PasswordReset');
const { sendOtpEmail } = require('../utils/sendEmail');

const router = express.Router();

// helper: make a 6-digit OTP as a string (e.g., "123456")
function makeOtp() {
    return String(Math.floor(100000 + Math.random() * 900000));
}

// POST /auth/request-reset  { email }
router.post('/request-reset', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ message: 'Email required' });

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            // per your spec: tell user to enter a valid registered email
            return res.status(400).json({ message: 'Enter a valid registered email' });
        }

        const otp = makeOtp();                                       // make a code
        const otpHash = await bcrypt.hash(otp, 10);                  // hash the code
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000);     // 10 minutes

        // upsert a reset record for this email
        await PasswordReset.findOneAndUpdate(
            { email: email.toLowerCase() },
            { email: email.toLowerCase(), otpHash, expiresAt, attempts: 0 },
            { upsert: true, new: true }
        );

        await sendOtpEmail(email, otp);                              // send email
        return res.json({ ok: true, message: 'OTP sent to your email' });
    } catch (err) {
        console.error('request-reset error:', err);
        return res.status(500).json({ message: 'Server error' });
    }
});

// POST /auth/verify-otp  { email, otp }
router.post('/verify-otp', async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) return res.status(400).json({ message: 'Email and OTP required' });

        const rec = await PasswordReset.findOne({ email: email.toLowerCase() });
        if (!rec) return res.status(400).json({ message: 'No active reset request' });
        if (rec.expiresAt < new Date()) return res.status(400).json({ message: 'OTP expired' });
        if (rec.attempts >= 5) return res.status(429).json({ message: 'Too many attempts' });

        const ok = await bcrypt.compare(String(otp), rec.otpHash);
        if (!ok) {
            rec.attempts += 1; // track failed tries
            await rec.save();
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        return res.json({ ok: true, message: 'OTP verified' });
    } catch (err) {
        console.error('verify-otp error:', err);
        return res.status(500).json({ message: 'Server error' });
    }
});

// POST /auth/reset-password  { email, otp, newPassword }
router.post('/reset-password', async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword)
            return res.status(400).json({ message: 'Email, OTP, and new password required' });

        if (newPassword.length < 8)
            return res.status(400).json({ message: 'Password must be at least 8 characters' });

        const rec = await PasswordReset.findOne({ email: email.toLowerCase() });
        if (!rec) return res.status(400).json({ message: 'No active reset request' });
        if (rec.expiresAt < new Date()) return res.status(400).json({ message: 'OTP expired' });

        const ok = await bcrypt.compare(String(otp), rec.otpHash);
        if (!ok) return res.status(400).json({ message: 'Invalid OTP' });

        // Hash and save the new password on the user
        const passwordHash = await bcrypt.hash(newPassword, 10);
        await User.findOneAndUpdate({ email: email.toLowerCase() }, { passwordHash });

        // Remove the reset record so the OTP can’t be reused
        await PasswordReset.deleteOne({ email: email.toLowerCase() });

        return res.json({ ok: true, message: 'Password reset successful' });
    } catch (err) {
        console.error('reset-password error:', err);
        return res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
