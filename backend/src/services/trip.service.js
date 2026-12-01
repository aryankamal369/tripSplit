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


// trip join 
const joinTripService = async(inviteCode, userId)=>{
    const trip = await Trip.findOne({inviteCode})

    if(!trip){
        throw new Error('Trip not found. Invalid invite code.')
    }

    const isDuplicateMember = trip.members.some(
        member => member.userId.toString() === userId.toString()
    )

    if(isDuplicateMember){
        throw new Error('You are already a member of this trip.')
    }

    trip.members.push(
        {userId: userId}
    )

    await trip.save()

    return trip
}


// Get All my trips services
const getMyTripsServices = async (userId)=>{
    const trips = await Trip.find({
        'members.userId': userId
    })

    return trips
}

module.exports = {createTripService, joinTripService, getMyTripsServices}