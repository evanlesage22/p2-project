const express = require('express');
const router  = express.Router();
const stats   = require('../controllers/statsController');

router.get('/', stats.getStats);

module.exports = router;
