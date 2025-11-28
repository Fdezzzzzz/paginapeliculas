var fs = require('fs');
var path = require('path');
var express = require('express');
var router = express.Router();

/*pagina principal*/
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});


// Soporte
router.get('/soporte', function(req, res) {
  res.render('soporte');
});
module.exports = router;

//formulario inicio sesion
router.get('/iniciosesion', function(req, res, next) {
  res.render('iniciosesion'); 
});
