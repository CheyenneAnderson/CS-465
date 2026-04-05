const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trip');

router.route('/trips')
    .get(tripsController.triplist);


router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;  
