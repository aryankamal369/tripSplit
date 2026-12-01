const mongoose = require('mongoose');
const {createTripService} = require('../services/trip.service')

const createTrip = async (req, res)=>{
    try{
        const {title, destination, startDate, endDate, createdBy } = req.body;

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

        const start = new Date(startDate)
        const end = new Date(endDate)

        if(!startDate || !endDate){
            return res.status(400).json({
                success: false,
                message: 'Trip start date and end date are required'
            })
        }

        if(start > end){
            return res.status(400).json({
                success: false,
                message: 'Start date cannot be after end date'
            })
        }

        if(isNaN(start.getTime()) || isNaN(end.getTime())){
            return res.status(400).json({
                success: false,
                message: 'Invalid date'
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
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { createTrip }