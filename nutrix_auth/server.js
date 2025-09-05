// server.js
// Purpose: create an Express server, connect to MongoDB, mount /auth routes.

require('dotenv').config();               // load .env values
const express = require('express');       // web framework
const mongoose = require('mongoose');     // MongoDB ODM
const cors = require('cors');             // allow Expo app to call this API
const authRoutes = require('./routes/auth');

const app = express();

// Middlewares
app.use(cors());                          // allow requests from RN/Expo
app.use(express.json());                  // parse JSON request bodies

// MongoDB connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch((err) => console.error('❌ Mongo connection error:', err));

// Routes
app.use('/auth', authRoutes);

// Health check
app.get('/health', (_req, res) => res.json({ ok: true }));

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 Auth server running at http://localhost:${PORT}`);
});
