const User = require('../models/User');

exports.getRegister = (req, res) => {
  res.render('register', { error: null, session: req.session });
};

exports.postRegister = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const user = new User({ username, email, password });
    await user.save();
    req.session.userId   = user._id.toString();
    req.session.username = user.username;
    res.redirect('/tasks/dashboard');
  } catch (err) {
    const error = err.code === 11000
      ? 'Username or email already taken.'
      : 'Registration failed. Please try again.';
    res.render('register', { error, session: req.session });
  }
};

exports.getLogin = (req, res) => {
  res.render('login', { error: null, session: req.session });
};

exports.postLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await user.comparePassword(password))) {
      return res.render('login', { error: 'Invalid email or password.', session: req.session });
    }
    req.session.userId   = user._id.toString();
    req.session.username = user.username;
    res.redirect('/tasks/dashboard');
  } catch {
    res.render('login', { error: 'Login failed. Please try again.', session: req.session });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/'));
};
