const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.redirect('/login');

  try {
    const user = jwt.verify(token, 'secret_key');
    req.user = user;
    next();
  } catch {
    res.redirect('/login');
  }
};

router.get('/profile', authMiddleware, (req, res) => {
  res.render('profile', { user: req.user });
});

module.exports = router;
