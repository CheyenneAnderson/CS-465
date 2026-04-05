const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
};

//var fs = require('fs'); 
//var trips = JSON.parse(fs.readFileSync('./app_server/data/trips.json','utf8')); 

/* GET travel view*/
const travel = async function (req,res,next) {
    await fetch(tripsEndpoint, options)
        .then(res => res.json())
        .then(json => {
            let message = null;
            if (!(json instanceof Array)) {
                message = 'API lookup error';
                json = [];
            } else { 
                if (!(json.length)) {
                    message = "No trips found in our database!";
                }        
            }
            res.render("travel", { title: "Travlr Getaways", trips: json, message });
        })
        .catch(err => res.status(500).send(err.message));
    };   

const trip = async function(req, res, next) {
    const tripEndpoint = `${tripsEndpoint}/${req.params.tripCode}`;

    await fetch(tripEndpoint, options)
        .then(res => {
            if (res.status === 404) {
                return null;
            }
            if (!res.ok) {
                throw new Error('API lookup error');
            }
            return res.json();
        })
        .then(json => {
            if (!json) {
                return res.status(404).render('error', { message: 'Trip not found', error: {} });
            }

            return res.render('trip', { title: 'Travlr Getaways', trip: json });
        })
        .catch(err => res.status(500).send(err.message));
};

    module.exports = {
        travel,
        trip
    };