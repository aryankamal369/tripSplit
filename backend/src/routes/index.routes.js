const {Router} = require('express')
const tripRouter = require('./trip.routes')
const authRouter = require('./auth.routes')

const router = Router()


router.use('/trips', tripRouter)
router.use('/auth', authRouter)


module.exports = router