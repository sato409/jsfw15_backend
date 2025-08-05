require('dotenv').config();             // ← .env を読む
const express = require('express');
const mongoose = require('mongoose');
const Note = require('./models/Note');  // あなたの Note.js を利用

const app = express();
const PORT = 3000;

app.use(express.json());

// ① MongoDB に接続
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// ② ルート
app.get('/api/notes', async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'failed to fetch notes' });
  }
});

app.post('/api/notes', async (req, res) => {
  try {
    const newNote = new Note({
      title: req.body.title,
      content: req.body.content,
    });
    const saved = await newNote.save();
    res.json(saved);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'failed to save note' });
  }
});

// ③ サーバ起動
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
