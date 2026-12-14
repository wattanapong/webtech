const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);

const store = new MySQLStore({     // creates table "sessions"
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

module.exports = session({
  secret: process.env.SESSION_SECRET,  // long random string
  store,
  resave: false,
  saveUninitialized: false,            // no cookie before login
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 2 * 3600e3,
            secure: process.env.NODE_ENV === 'production' },
});
