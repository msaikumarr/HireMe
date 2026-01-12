const express = require('express');
const {
  uploadResume,
  getSkills,
  updateSkills,
  deleteResume,
} = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../config/multer');

const router = express.Router();

router.use(protect); // All routes are protected

router.post('/upload', upload.single('resume'), uploadResume);
router.get('/skills', getSkills);
router.put('/skills', updateSkills);
router.delete('/', deleteResume);

module.exports = router;