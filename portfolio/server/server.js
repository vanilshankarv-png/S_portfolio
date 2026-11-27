require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

// ---- Model: one document per contact message ----
const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, match: /^\S+@\S+\.\S+$/ },
    subject: { type: String, required: true, trim: true, maxlength: 160 },
    message: { type: String, required: true, trim: true, maxlength: 2000 }
  },
  { timestamps: true }
);
const Message = mongoose.model('Message', messageSchema);

// ---- Routes ----
app.get('/api/health', (req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const saved = await Message.create({ name, email, subject, message });
    res.status(201).json({ ok: true, id: saved._id });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ ok: false, error: 'Please fill in all fields with a valid email.' });
    }
    console.error(err);
    res.status(500).json({ ok: false, error: 'Server error. Please try again.' });
  }
});

// Read messages: send the header  x-admin-key: <ADMIN_KEY from .env>
app.get('/api/messages', async (req, res) => {
  if (!process.env.ADMIN_KEY || req.header('x-admin-key') !== process.env.ADMIN_KEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
  const messages = await Message.find().sort({ createdAt: -1 }).limit(100);
  res.json({ ok: true, messages });
});

// ---- Start ----
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
