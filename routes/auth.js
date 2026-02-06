const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const csrf = require('csurf');

const router = express.Router();
const csrfProtection = csrf({ cookie: true });

const users = [];

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5
});

router.get('/register', csrfProtection, (req, res) => {
  res.render('register', { csrfToken: req.csrfToken() });
});

router.post('/register', csrfProtection, async (req, res) => {
  const { username, password } = req.body;
  if (!username || password.length < 6) return res.redirect('/register');

  const hash = await bcrypt.hash(password, 10);

  users.push({
    id: users.length + 1,
    username,
    passwordHash: hash,
    role: 'user'
  });

  res.redirect('/login');
});

router.get('/login', csrfProtection, (req, res) => {
  res.render('login', { csrfToken: req.csrfToken() });
});

router.post('/login', limiter, csrfProtection, async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.redirect('/login');
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    'secret_key',
    { expiresIn: '1h' }
  );

  res.cookie('token', token, { httpOnly: true });
  res.redirect('/profile');
});

module.exports = router;
