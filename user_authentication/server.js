
const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const authRoutes = require('./routes/authRoutes')

dotenv.config()

const app = express()

// Middleware to parse JSON bodies
app.use(express.json())

// Database connection
mongoose
    .connect(process.env.MONGODB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err))

// Use authentication routes
app.use('/users', authRoutes)

// Start server
app.listen(3000, () => {
    console.log('Server is running on 3000')
})

module.exports = app
