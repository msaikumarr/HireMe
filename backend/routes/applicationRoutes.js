const express = require('express');
const { body } = require('express-validator');
const {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
  searchApplications,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');

const router = express.Router();

// Validation rules
const applicationValidation = [
  body('company').trim().notEmpty().withMessage('Company name is required'),
  body('role').trim().notEmpty().withMessage('Job role is required'),
];

router.use(protect); // All routes are protected

router.route('/')
  .get(getApplications)
  .post(applicationValidation, validateRequest, createApplication);

router.get('/search', searchApplications);

router.route('/:id')
  .get(getApplication)
  .put(updateApplication)
  .delete(deleteApplication);

module.exports = router;