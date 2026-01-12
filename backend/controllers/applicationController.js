
const Application = require('../models/Application');

// @desc    Get all applications for logged in user
// @route   GET /api/applications
// @access  Private
const getApplications = async (req, res, next) => {
  try {
    const { status, company, platform, sortBy, fromDate, toDate } = req.query;
    
    // Build query
    const query = { user: req.user._id };

    if (status) query.status = status;
    if (company) query.company = new RegExp(company, 'i');
    if (platform) query.platform = platform;
    
    if (fromDate || toDate) {
      query.applicationDate = {};
      if (fromDate) query.applicationDate.$gte = new Date(fromDate);
      if (toDate) query.applicationDate.$lte = new Date(toDate);
    }

    // Sort options
    let sort = '-applicationDate'; // default: newest first
    if (sortBy === 'oldest') sort = 'applicationDate';
    if (sortBy === 'company') sort = 'company';
    if (sortBy === 'status') sort = 'status';

    const applications = await Application.find(query).sort(sort);

    res.json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
const getApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Make sure user owns application
    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    res.json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new application
// @route   POST /api/applications
// @access  Private
const createApplication = async (req, res, next) => {
  try {
    req.body.user = req.user._id;

    const application = await Application.create(req.body);

    res.status(201).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application
// @route   PUT /api/applications/:id
// @access  Private
const updateApplication = async (req, res, next) => {
  try {
    let application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Make sure user owns application
    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete application
// @route   DELETE /api/applications/:id
// @access  Private
const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Make sure user owns application
    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await application.deleteOne();

    res.json({
      success: true,
      data: {},
      message: 'Application deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Search applications
// @route   GET /api/applications/search
// @access  Private
const searchApplications = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const applications = await Application.find({
      user: req.user._id,
      $or: [
        { company: new RegExp(q, 'i') },
        { role: new RegExp(q, 'i') },
        { notes: new RegExp(q, 'i') },
      ],
    }).sort('-applicationDate');

    res.json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplication,
  createApplication,
  updateApplication,
  deleteApplication,
  searchApplications,
};