
const express = require('express')
const router = express.Router()

const Application = require('../models/Application')

// GET: Get all applications
router.get('/', async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      data: applications
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// POST: Add an application
router.post('/', async (req, res) => {
  try {
    const { company, role, date, status } = req.body

    if (!company || !role || !date) {
      return res.status(400).json({
        success: false,
        message: 'Company, role and date are required'
      })
    }

    const application = await Application.create({
      company,
      role,
      date,
      status
    })

    res.status(201).json({
      success: true,
      data: application
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

// PUT: Update an application
router.put('/:id', async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      })
    }

    res.status(200).json({
      success: true,
      data: application
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

// DELETE: Delete an application
router.delete('/:id', async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(
      req.params.id
    )

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Application deleted successfully'
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

// Export the router
module.exports = router
