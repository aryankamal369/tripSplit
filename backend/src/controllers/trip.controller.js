const mongoose = require('mongoose');
const {createTripService, joinTripService, getMyTripsServices} = require('../services/trip.service')

const createTrip = async (req, res)=>{
    try{
        const { title, destination, startDate, endDate } = req.body;
        const createdBy = req.user.userId;

        if(!title || !title.trim()){
            return res.status(400).json({
                success: false,
                message: 'Trip title is required'
            })
        }

        if(!destination || !destination.trim()){
            return res.status(400).json({
                success: false,
                message: 'Trip destination is required'
            })
        }

        if(!startDate || !endDate){
            return res.status(400).json({
                success: false,
                message: 'Trip start date and end date are required'
            })
        }

        const start = new Date(startDate)
        const end = new Date(endDate)

        if(isNaN(start.getTime()) || isNaN(end.getTime())){
            return res.status(400).json({
                success: false,
                message: 'Invalid date'
            })
        }

        if(start > end){
            return res.status(400).json({
                success: false,
                message: 'Start date cannot be after end date'
            })
        }



        if(!createdBy || !mongoose.Types.ObjectId.isValid(createdBy)){
            return res.status(400).json({
                success: false,
                message: 'Valid user ID is required'
            })
        }


        const trip = await createTripService({
                title,
                destination,
                startDate,
                endDate,
                createdBy
        })

        return res.status(201).json({
            success: true,
            message: 'Trip created successfully',
            trip
        })
    }catch(error){
        console.log(error)
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const joinTrip = async (req, res)=>{
    try{
        const {inviteCode} = req.body;
        const userId = req.user.userId

        if(!inviteCode || !inviteCode.trim()){
            return res.status(400).json({
                success: false,
                message: 'Invite code is required'
            })
        }

        const trip = await joinTripService(inviteCode, userId)

        return res.status(200).json({
            success: true,
            message: 'Joined trip successfully',
            trip
        })
    }catch(error){
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}


const getMyTrips = async (req, res)=>{
    try{
        const userId = req.user.userId;

        const trips = await getMyTripsServices(userId)

        return res.status(200).json({
            success: true,
            count: trips.length,
            trips
        })
    }catch(error){
        console.log(error)
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { createTrip, joinTrip, getMyTrips }