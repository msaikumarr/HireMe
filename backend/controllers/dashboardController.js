const Application = require('../models/Application');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Total applications
    const totalApplications = await Application.countDocuments({ user: userId });

    // Status counts
    const statusCounts = await Application.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const stats = {
      total: totalApplications,
      applied: 0,
      interview: 0,
      offer: 0,
      rejected: 0,
      shortlisted: 0,
      accepted: 0,
    };

    statusCounts.forEach(item => {
      const status = item._id.toLowerCase();
      stats[status] = item.count;
    });

    // Platform distribution
    const platformStats = await Application.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$platform', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Recent applications (last 7)
    const recentApplications = await Application.find({ user: userId })
      .sort('-applicationDate')
      .limit(7)
      .select('company role status applicationDate');

    // Monthly trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrends = await Application.aggregate([
      { 
        $match: { 
          user: userId,
          applicationDate: { $gte: sixMonthsAgo }
        } 
      },
      {
        $group: {
          _id: {
            year: { $year: '$applicationDate' },
            month: { $month: '$applicationDate' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // Upcoming follow-ups
    const upcomingFollowUps = await Application.find({
      user: userId,
      followUpDate: { $gte: new Date() },
    })
      .sort('followUpDate')
      .limit(5)
      .select('company role followUpDate status');

    res.json({
      success: true,
      data: {
        stats,
        platformStats,
        recentApplications,
        monthlyTrends,
        upcomingFollowUps,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get analytics data
// @route   GET /api/dashboard/analytics
// @access  Private
const getAnalytics = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Success rate (offers / total)
    const totalApps = await Application.countDocuments({ user: userId });
    const offers = await Application.countDocuments({ user: userId, status: 'Offer' });
    const successRate = totalApps > 0 ? ((offers / totalApps) * 100).toFixed(2) : 0;

    // Average time to response
    const applications = await Application.find({ 
      user: userId,
      status: { $in: ['Interview', 'Offer', 'Rejected'] }
    });

    let totalDays = 0;
    let count = 0;

    applications.forEach(app => {
      if (app.updatedAt && app.applicationDate) {
        const days = Math.floor((app.updatedAt - app.applicationDate) / (1000 * 60 * 60 * 24));
        totalDays += days;
        count++;
      }
    });

    const avgResponseTime = count > 0 ? Math.round(totalDays / count) : 0;

    // Most active companies
    const topCompanies = await Application.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$company', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      success: true,
      data: {
        successRate,
        avgResponseTime,
        topCompanies,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats, getAnalytics };