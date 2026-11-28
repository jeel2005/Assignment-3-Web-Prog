// Router setup using router.get() and res.render() from CRUD_Part-1 (routes/index.js).

let express = require('express');
let router = express.Router();

/* GET home page (splash page). */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Home' });
});
/* GET home page. (A second route so /home also works) */
router.get('/home', function(req, res, next) {
  res.render('index', { title: 'Home' });
});

module.exports = router;
