var express = require('express');
var router = express.Router();

const { servidorVivo } = require('../controllers/indexController');



/* GET home page. */
router.get('/', servidorVivo);

module.exports = router;
