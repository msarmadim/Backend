var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session')
const fileupload = require('express-fileupload')
const cors = require('cors')
var flash = require('express-flash')
let projectName="Renofield"
var indexRouter = require('./routes/index');
var api = require('./routes/api');

var app = express();
const server = require('http').Server(app);

var dotenv = require("dotenv");

dotenv.config();

const PORT =  process.env.PORT || 2345


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors())


app.use(fileupload());
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

app.use('/admin', indexRouter);
app.use('/', api);

// catch 404 and forward to error handler
// app.use(function(req, res, next) {
//   next(createError(404));
// });


app.use(express.static(path.join(__dirname, 'dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});



// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});


server.listen(PORT, (req, res) => {
  console.log(`${projectName} - Server Start Successfully ${PORT}`);
})

module.exports = app;
