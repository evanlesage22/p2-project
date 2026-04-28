const express = require('express');
const router  = express.Router();
const vol     = require('../controllers/volunteerController');

router.post('/subscribe',     vol.subscribe);
router.get('/lookup',         vol.getLookup);
router.get('/subscriptions',  vol.getSubscriptions);

module.exports = router;
