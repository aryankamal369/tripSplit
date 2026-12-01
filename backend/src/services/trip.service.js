const Trip = require('../models/trip.model')
const crypto = require('node:crypto')

const generateInviteCode = ()=>{
    return crypto.randomBytes(4).toString('hex').toUpperCase()
}


const createTripService = async(tripData)=>{
    const {title, destination, startDate, endDate, createdBy } = tripData

    const trip = await Trip.create({
        title,
        destination,
        startDate,
        endDate,
        createdBy,
        members: [
            {
                userId: createdBy
            }
        ],
        inviteCode: generateInviteCode()
    })
    
    return trip
}

module.exports = {createTripService}