
const express = require('express')
const mongoose = require('mongoose')
const userRoutes = require('./routes/userRoutes')
const articleRoutes = require('./routes/articleRoutes')

require('dotenv').config()

const app = express()

// Middleware
app.use(express.json())

// Database connection
mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err))

// Routes
app.use('/user', userRoutes)
app.use('/', articleRoutes)

// Start server
const PORT = 3000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

module.exports = app
