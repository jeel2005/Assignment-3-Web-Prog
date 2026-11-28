// Requires - CRUD_Part-1 example (config/app.js)
let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

// Connecting the routers - CRUD_Part-1 example (config/app.js)
let indexRouter = require('../routes/index');
let recipesRouter = require('../routes/recipes');

let app = express();

// The site name used by every page (app.locals)
app.locals.siteName = 'The Recipe Box';

// Connecting to MongoDB with mongoose.connect, and the error/open messages -
// CRUD_Part-1 example (config/app.js) and the MongoDB slides.
// The address comes from config/db.js, NOT from this file.
const mongoose = require('mongoose');
let DB = require('./db');
mongoose.connect(DB.URI).catch(err => {  // .catch prints a short message
  console.log('Could not connect to MongoDB: ' + err.message);
});
let mongoDB = mongoose.connection;
mongoDB.on('error',console.error.bind(console,'Connection Error'));
mongoDB.once('open',()=>{
  console.log('Connected to MongoDB')
});

// View engine, middleware and error handling based on WebProject (config/app.js).
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
// Serve node_modules to load Bootstrap (CRUD_Part-1, config/app.js).
app.use(express.static(path.join(__dirname,'../node_modules')));

// Set up routes based on CRUD_Part-1 (config/app.js).
app.use('/', indexRouter);
app.use('/recipes', recipesRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // Only show error details in development mode.
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error',{title:'Error'});
});

module.exports = app;
