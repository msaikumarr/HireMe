
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Job = require('../models/Job');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const sampleJobs = [
  {
    title: 'Frontend Developer',
    company: 'TechCorp India',
    description: 'Looking for a skilled frontend developer with React experience.',
    requiredSkills: ['React', 'JavaScript', 'HTML', 'CSS', 'Redux'],
    location: 'Bangalore, India',
    salary: '₹6-10 LPA',
    experienceLevel: 'Entry Level',
    jobType: 'Full-time',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'Full Stack Developer Intern',
    company: 'StartupXYZ',
    description: 'Internship opportunity for MERN stack developers.',
    requiredSkills: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    location: 'Remote',
    salary: '₹15,000/month',
    experienceLevel: 'Internship',
    jobType: 'Internship',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'Backend Developer',
    company: 'CloudSystems',
    description: 'Backend developer needed for microservices architecture.',
    requiredSkills: ['Node.js', 'Express.js', 'MongoDB', 'REST API', 'AWS'],
    location: 'Pune, India',
    salary: '₹8-12 LPA',
    experienceLevel: 'Mid Level',
    jobType: 'Full-time',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'Python Developer',
    company: 'DataTech Solutions',
    description: 'Python developer for data processing and API development.',
    requiredSkills: ['Python', 'Django', 'PostgreSQL', 'REST API', 'Docker'],
    location: 'Hyderabad, India',
    salary: '₹7-11 LPA',
    experienceLevel: 'Entry Level',
    jobType: 'Full-time',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'Data Analyst Intern',
    company: 'Analytics Pro',
    description: 'Internship for data analysis and visualization.',
    requiredSkills: ['Python', 'Pandas', 'Excel', 'SQL', 'Power BI'],
    location: 'Mumbai, India',
    salary: '₹12,000/month',
    experienceLevel: 'Internship',
    jobType: 'Internship',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'React Native Developer',
    company: 'MobileFirst Inc',
    description: 'Mobile app developer for cross-platform applications.',
    requiredSkills: ['React Native', 'JavaScript', 'Redux', 'Firebase', 'Git'],
    location: 'Chennai, India',
    salary: '₹6-9 LPA',
    experienceLevel: 'Entry Level',
    jobType: 'Full-time',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'DevOps Engineer',
    company: 'InfraCloud',
    description: 'DevOps engineer for CI/CD pipeline management.',
    requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Linux'],
    location: 'Bangalore, India',
    salary: '₹10-15 LPA',
    experienceLevel: 'Mid Level',
    jobType: 'Full-time',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'UI/UX Designer',
    company: 'DesignStudio',
    description: 'UI/UX designer for web and mobile applications.',
    requiredSkills: ['Figma', 'Adobe XD', 'HTML', 'CSS', 'User Research'],
    location: 'Delhi, India',
    salary: '₹5-8 LPA',
    experienceLevel: 'Entry Level',
    jobType: 'Full-time',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'Machine Learning Intern',
    company: 'AI Innovations',
    description: 'Internship in machine learning and AI projects.',
    requiredSkills: ['Python', 'TensorFlow', 'Machine Learning', 'NumPy', 'Pandas'],
    location: 'Remote',
    salary: '₹20,000/month',
    experienceLevel: 'Internship',
    jobType: 'Internship',
    applyUrl: 'https://example.com/apply',
  },
  {
    title: 'QA Automation Engineer',
    company: 'TestLabs',
    description: 'Automation testing engineer for web applications.',
    requiredSkills: ['Selenium', 'JavaScript', 'Jest', 'Cypress', 'Git'],
    location: 'Pune, India',
    salary: '₹5-7 LPA',
    experienceLevel: 'Entry Level',
    jobType: 'Full-time',
    applyUrl: 'https://example.com/apply',
  },
];

const seedJobs = async () => {
  try {
    await Job.deleteMany();
    await Job.insertMany(sampleJobs);
    console.log(' Sample jobs seeded successfully!');
    process.exit();
  } catch (error) {
    console.error(' Error seeding jobs:', error);
    process.exit(1);
  }
};

seedJobs();