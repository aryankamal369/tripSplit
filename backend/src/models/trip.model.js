const mongoose = require('mongoose')

const tripSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true 
    },
    destination: {
        type: String
    },
    startDate: {
        type: Date
    },
    endDate: {
        type: Date
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    members: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            joinedAt: {
                type: Date,
                default: Date.now
            }
        }
    ],
    inviteCode: {
        type: String,
        required: true,
        unique: true
    }
}, {
    timestamps: true
})

const tripModel = mongoose.model('Trip', tripSchema)

module.exports = tripModel