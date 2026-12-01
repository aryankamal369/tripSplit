const mongoose = require('mongoose')

const expenseSchema = new mongoose.Schema({
    tripId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trip',
        required: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        default: 'Other'
    },
    amountPaise: {
        type: Number,
        required: true,
        min: 1,
        validate: Number.isSafeInteger
    },
    paidBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    splitType: {
        type: String,
        enum: ['equal', 'custom'],
        required: true
    },
    splits: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            sharePaise: {
                type: Number,
                required: true,
                min: 0
            }
        }
    ]
}, {
    timestamps: true
})

const expenseModel = mongoose.model('Expense', expenseSchema)

module.exports = expenseModel