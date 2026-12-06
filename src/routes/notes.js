const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const { isAuthenticated } = require('../helpers/auth');
const NoteController = require('../controllers/NoteController');

router.get('/notes/add', isAuthenticated, (req, res) => {
  res.render('notes/new-note');
});

router.post(
  '/notes/new-note',
  isAuthenticated,
  NoteController.validate,
  NoteController.checkValidation,
  async (req, res) => {
    const { word, translate } = req.body;
    const newNote = new Note({ word, translate });
    newNote.user = req.user.id;
    await newNote.save();
    req.flash('success_msg', 'Dodano pomyślnie');
    res.redirect('/notes');
  }
);

router.get('/notes', isAuthenticated, async (req, res) => {
  const notes = await Note.find({ user: req.user.id }).sort({ date: 'desc' }).lean();

  res.render('notes/all-notes', { notes });
});

router.get('/notes/edit/:id', isAuthenticated, async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.user.id }).lean();
  if (!note) return res.redirect('/notes');
  res.render('notes/edit-note', { note });
});

router.put(
  '/notes/edit-note/:id',
  isAuthenticated,
  NoteController.validate,
  NoteController.checkValidation,
  async (req, res) => {
    const { word, translate } = req.body;
    await Note.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, { word, translate });
    req.flash('success_msg', 'Zmiany zostały zapisane');
    res.redirect('/notes');
  }
);

router.delete('/notes/delete/:id', isAuthenticated, async (req, res) => {
  await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  req.flash('success_msg', 'Słówko usunięte');
  res.redirect('/notes');
});

module.exports = router;
