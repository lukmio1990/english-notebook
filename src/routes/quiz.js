const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const { isAuthenticated } = require('../helpers/auth');

router.get('/quiz', isAuthenticated, async (req, res) => {
  const len = await Note.countDocuments({ user: req.user.id });
  if (len === 0) {
    req.flash('error_msg', 'Dodaj najpierw jakieś słówka');
    return res.redirect('/notes/add');
  }
  const random = Math.floor(Math.random() * len);
  const note = await Note.findOne({ user: req.user.id }).skip(random).lean();

  res.render('quiz/quiz', { note });
});

router.post('/quiz', isAuthenticated, async (req, res) => {
  const { reply, id } = req.body;
  const field = reply === '1' ? 'correct' : reply === '0' ? 'uncorrect' : null;

  if (field) {
    await Note.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { $inc: { [field]: 1 } }
    );
  }

  res.redirect('/quiz');
});

module.exports = router;
