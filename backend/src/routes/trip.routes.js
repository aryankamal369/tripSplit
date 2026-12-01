const {Router} = require('express')
const {createTrip} = require('../controllers/trip.controller')

const router = Router();

router.post('/', createTrip)


module.exports = router