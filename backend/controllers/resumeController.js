const Resume = require('../models/Resume');
const User = require('../models/User');
const { parseResume } = require('../utils/pdfParser');
const { extractSkills } = require('../utils/skillExtractor');
const fs = require('fs');

// @desc    Upload and parse resume
// @route   POST /api/resume/upload
// @access  Private
const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    // Parse the resume
    const extractedText = await parseResume(req.file.path, req.file.mimetype);

    // Extract skills from text
    const skills = extractSkills(extractedText);

    // Check if user already has a resume
    let resume = await Resume.findOne({ user: req.user._id });

    if (resume) {
      // Delete old file
      if (fs.existsSync(resume.filePath)) {
        fs.unlinkSync(resume.filePath);
      }

      // Update resume
      resume.filename = req.file.filename;
      resume.filePath = req.file.path;
      resume.extractedText = extractedText;
      resume.extractedSkills = skills;
      resume.uploadDate = Date.now();
      await resume.save();
    } else {
      // Create new resume
      resume = await Resume.create({
        user: req.user._id,
        filename: req.file.filename,
        filePath: req.file.path,
        extractedText,
        extractedSkills: skills,
      });
    }

    // Update user's skills
    await User.findByIdAndUpdate(req.user._id, { skills });

    res.status(201).json({
      success: true,
      data: {
        filename: resume.filename,
        extractedSkills: resume.extractedSkills,
        uploadDate: resume.uploadDate,
      },
    });
  } catch (error) {
    // Delete uploaded file if processing failed
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    next(error);
  }
};

// @desc    Get user's resume and skills
// @route   GET /api/resume/skills
// @access  Private
const getSkills = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ user: req.user._id });

    if (!resume) {
      return res.status(404).json({ 
        success: false,
        message: 'No resume uploaded yet' 
      });
    }

    res.json({
      success: true,
      data: {
        skills: resume.extractedSkills,
        filename: resume.filename,
        uploadDate: resume.uploadDate,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update skills manually
// @route   PUT /api/resume/skills
// @access  Private
const updateSkills = async (req, res, next) => {
  try {
    const { skills } = req.body;

    if (!skills || !Array.isArray(skills)) {
      return res.status(400).json({ message: 'Skills must be an array' });
    }

    const resume = await Resume.findOne({ user: req.user._id });

    if (!resume) {
      return res.status(404).json({ message: 'No resume found. Please upload a resume first.' });
    }

    resume.extractedSkills = skills;
    await resume.save();

    // Also update user's skills
    await User.findByIdAndUpdate(req.user._id, { skills });

    res.json({
      success: true,
      data: {
        skills: resume.extractedSkills,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete resume
// @route   DELETE /api/resume
// @access  Private
const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ user: req.user._id });

    if (!resume) {
      return res.status(404).json({ message: 'No resume found' });
    }

    // Delete file
    if (fs.existsSync(resume.filePath)) {
      fs.unlinkSync(resume.filePath);
    }

    await resume.deleteOne();

    res.json({
      success: true,
      message: 'Resume deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadResume,
  getSkills,
  updateSkills,
  deleteResume,
};