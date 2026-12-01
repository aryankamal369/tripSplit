const mongoose = require('mongoose')
const Expense = require('./src/models/expense.model')

async function testExpense() {
    const expense = new Expense({
        tripId: new mongoose.Types.ObjectId(),
        description: 'Hotel booking',
        category: 'Accommodation',
        amountPaise: 100000,
        paidBy: new mongoose.Types.ObjectId(),
        splitType: 'equal',
        splits: [
            {
                userId: new mongoose.Types.ObjectId(),
                sharePaise: 50000
            },
            {
                userId: new mongoose.Types.ObjectId(),
                sharePaise: 50000
            }
        ]
    })

    try {
        await expense.validate()
        console.log('Expense Model validation successful!')
    } catch (error) {
        console.log('Validation failed:', error.message)
    }
}

testExpense()