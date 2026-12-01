const express = require('express');
const morgan = require('morgan');
const indexRouter = require('./routes/index.routes');
const cookieParser = require('cookie-parser')

const app = express();


app.use(morgan('dev'))
app.use(express.json())
app.use(cookieParser())

app.use('/api', indexRouter)

module.exports = app