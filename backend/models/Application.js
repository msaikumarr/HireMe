const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  company: {
    type: String,
    required: [true, 'Please provide company name'],
    trim: true,
  },
  role: {
    type: String,
    required: [true, 'Please provide job role'],
    trim: true,
  },
  platform: {
    type: String,
    enum: ['LinkedIn', 'Indeed', 'Naukri', 'Company Website', 'Referral', 'Career Fair', 'Other'],
    default: 'LinkedIn',
  },
  applicationDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['Applied', 'Interview', 'Offer', 'Rejected', 'Shortlisted', 'Accepted'],
    default: 'Applied',
  },
  followUpDate: {
    type: Date,
  },
  notes: {
    type: String,
    trim: true,
  },
  jobDescription: {
    type: String,
  },
  salary: {
    type: String,
  },
  location: {
    type: String,
  },
  jobUrl: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field on save
applicationSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Application', applicationSchema);