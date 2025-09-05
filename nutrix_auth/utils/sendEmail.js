// utils/sendEmail.js
// Purpose: central email helper using nodemailer + your SMTP creds from .env

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false, // true only if you use port 465
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

/**
 * Sends a 6-digit OTP email to the user.
 * @param {string} to - Recipient email address
 * @param {string} otp - The one-time code (plain string, e.g. "123456")
 */
async function sendOtpEmail(to, otp) {
    const info = await transporter.sendMail({
        from: process.env.FROM_EMAIL,             // e.g. "Nutrix Support <support@nutrix.com>"
        to,                                       // user@example.com
        subject: 'Your Nutrix password reset code',
        text: `Your one-time code is ${otp}. It expires in 10 minutes.`,
        html: `<p>Your one-time code is <b>${otp}</b>. It expires in 10 minutes.</p>`,
    });
    // Optional: log messageId to trace email delivery
    console.log('📧 OTP email sent:', info.messageId);
    return info;
}

module.exports = { sendOtpEmail };
