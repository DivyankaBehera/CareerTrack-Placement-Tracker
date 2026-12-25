
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')

const app = express()

app.use(cors())
app.use(express.json())
const applicationRoutes = require('./routes/applicationRoutes')

app.use('/api/applications', applicationRoutes)

app.get('/', (req, res) => {
  res.send('Placement Tracker Backend is Running!')
})

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Backend API is working successfully!'
  })
})

const PORT = process.env.PORT || 5000

const startServer = async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
