const express = require('express');
const exphbs = require('express-handlebars');
const session = require('express-session');
const path = require('path');
const flash = require('connect-flash');
const passport = require('passport');
const methodOverride = require('method-override');
const MongoStore = require('connect-mongo');

const app = express();
require('./database');
require('./config/passport');

app.set('trust proxy', 1);
app.set('port', process.env.PORT || 3000);
//set handlebars
app.set('views', path.join(__dirname, 'views'));
app.engine(
  'hbs',
  exphbs({
    defaultLayout: 'main.hbs',
    layoutsDir: path.join(app.get('views'), 'layouts'),
    partialsDir: path.join(app.get('views'), 'partials'),
    extname: '.hbs',
    helpers: {
      rating: function(correct, uncorrect) {
        const number = correct + uncorrect;
        if (number === 0) {
          return 0;
        } else {
          return Math.floor((correct / number) * 100);
        }
      },
      total: function(correct, uncorrect) {
        const number = correct + uncorrect;
        return number;
      }
    }
  })
);
app.set('view engine', '.hbs');

//middlewares
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'zmien-mnie',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 14 }
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use(flash());

app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.error = req.flash('error');
  // res.locals.user = req.user || null;
  next();
});

app.use((req, res, next) => {
  res.locals.user = req.user
    ? { _id: req.user.id, name: req.user.name, email: req.user.email }
    : null;
  next();
});

//static
app.use(express.static(path.join(__dirname, 'public')));

//routes
app.use(require('./routes'));
app.use(require('./routes/users'));
app.use(require('./routes/notes'));
app.use(require('./routes/rules'));
app.use(require('./routes/quiz'));
app.use(require('./routes/instruction'));
app.use(require('./routes/exercises'));

//server is listening

app.listen(app.get('port'), () => {
  console.log('Server is running');
});
