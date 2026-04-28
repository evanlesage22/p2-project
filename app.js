require('dotenv').config();

const express      = require('express');
const session      = require('express-session');
const MongoStore   = require('connect-mongo');
const path         = require('path');
const Database     = require('./config/db');

const app = express();

Database.getInstance().connect().catch(err => {
  console.error('DB connection failed:', err);
  process.exit(1);
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

const taskRoutes      = require('./routes/taskRoutes');
const authRoutes      = require('./routes/authRoutes');
const volunteerRoutes = require('./routes/volunteerRoutes');
const statsRoutes     = require('./routes/statsRoutes');

app.use('/',          taskRoutes);
app.use('/auth',      authRoutes);
app.use('/volunteer', volunteerRoutes);
app.use('/stats',     statsRoutes);

app.use((req, res) => {
  res.status(404).render('index', { tasks: [], session: req.session });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
