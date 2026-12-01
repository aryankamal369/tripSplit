const {Router} = require('express')
const {createTrip, joinTrip, getMyTrips} = require('../controllers/trip.controller')
const {authMiddleware} = require('../middlewares/auth.middleware')

const router = Router();

router.post('/', authMiddleware, createTrip)
router.post('/join', authMiddleware, joinTrip)
router.get('/my-trips', authMiddleware, getMyTrips)


module.exports = router