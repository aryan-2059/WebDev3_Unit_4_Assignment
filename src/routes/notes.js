const express = require('express');
const { readDb, writeDb, generateId } = require('../db/store');
const { authenticateToken } = require('../middleware/auth');
const appEmitter = require('../events/emitter');

const router = express.Router();

router.use(authenticateToken);

router.get('/', (req, res) => {
  const db = readDb();
  const notes =
    req.user.role === 'admin'
      ? db.notes
      : db.notes.filter((n) => n.owner === req.user.id);
  return res.status(200).json(notes);
});

router.post('/', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  const db = readDb();
  const now = new Date().toISOString();
  const note = {
    _id: generateId(),
    title,
    content,
    owner: req.user.id,
    createdAt: now,
    updatedAt: now,
  };

  db.notes.push(note);
  writeDb(db);
  appEmitter.emit('noteCreated', note);

  return res.status(201).json(note);
});

router.put('/:id', (req, res) => {
  const { title, content } = req.body;
  const db = readDb();
  const note = db.notes.find((n) => n._id === req.params.id);

  if (!note) {
    return res.status(404).json({ message: 'Note not found' });
  }
  if (note.owner !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  if (title !== undefined) note.title = title;
  if (content !== undefined) note.content = content;
  note.updatedAt = new Date().toISOString();

  writeDb(db);
  return res.status(200).json(note);
});

router.delete('/:id', (req, res) => {
  const db = readDb();
  const index = db.notes.findIndex((n) => n._id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Note not found' });
  }
  if (db.notes[index].owner !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }

  db.notes.splice(index, 1);
  writeDb(db);
  return res.status(200).json({ message: 'Note deleted' });
});

module.exports = router;
