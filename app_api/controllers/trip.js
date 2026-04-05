const mongoose = require('mongoose');
const Trip = require('../models/travlr');

const triplist = async(req, res) => {
    const q = await Trip
        .find({})
        .exec();
    
    if(!(q)){
        return res
            .status(404)
            .json({ error: 'No trips found' });
    }else {
        return res
            .status(200)
            .json(q);
    }
};

const tripsFindByCode = async(req, res) => {
    const q = await Trip
        .findOne({ code: req.params.tripCode })
        .exec();
    
    if(!(q)){
        return res
            .status(404)
            .json({ error: 'Trip not found' });
    }else {
        return res
            .status(200)
            .json(q);
    }
};

module.exports = {
    triplist,
    tripsFindByCode
};