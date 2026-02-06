const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');

const app = express();

app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');

app.use('/', authRoutes);
app.use('/', profileRoutes);

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
