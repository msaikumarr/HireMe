const Job = require('../models/Job');
const User = require('../models/User');
const { rankJobs } = require('../utils/jobMatcher');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res, next) => {
  try {
    const { title, company, experienceLevel, jobType, skills } = req.query;

    const query = { isActive: true };

    if (title) query.title = new RegExp(title, 'i');
    if (company) query.company = new RegExp(company, 'i');
    if (experienceLevel) query.experienceLevel = experienceLevel;
    if (jobType) query.jobType = jobType;
    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim());
      query.requiredSkills = { $in: skillsArray };
    }

    const jobs = await Job.find(query).sort('-postedDate');

    res.json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get job recommendations based on user skills
// @route   GET /api/jobs/recommendations
// @access  Private
const getRecommendations = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user.skills || user.skills.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please upload your resume to get personalized recommendations',
      });
    }

    // Get all active jobs
    const jobs = await Job.find({ isActive: true });

    if (jobs.length === 0) {
      return res.json({
        success: true,
        message: 'No jobs available at the moment',
        data: [],
      });
    }

    // Rank jobs based on skill match
    const rankedJobs = rankJobs(jobs, user.skills);

    // Filter jobs with at least 20% match
    const recommendations = rankedJobs.filter(job => job.matchPercentage >= 20);

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations,
      userSkills: user.skills,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Private
const getJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Calculate match percentage for this job
    const user = await User.findById(req.user._id);
    let matchData = { percentage: 0, matchedSkills: [], missingSkills: job.requiredSkills };

    if (user.skills && user.skills.length > 0) {
      const { calculateMatchPercentage } = require('../utils/jobMatcher');
      matchData = calculateMatchPercentage(user.skills, job.requiredSkills);
    }

    res.json({
      success: true,
      data: {
        ...job.toObject(),
        matchPercentage: matchData.percentage,
        matchedSkills: matchData.matchedSkills,
        missingSkills: matchData.missingSkills,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new job (Admin feature)
// @route   POST /api/jobs
// @access  Private
const createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);

    res.status(201).json({
      success: true,
      data: job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private
const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json({
      success: true,
      data: job,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private
const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    await job.deleteOne();

    res.json({
      success: true,
      message: 'Job deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getJobs,
  getRecommendations,
  getJob,
  createJob,
  updateJob,
  deleteJob,
}; 