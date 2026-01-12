const calculateMatchPercentage = (userSkills, jobSkills) => {
  if (!userSkills || userSkills.length === 0 || !jobSkills || jobSkills.length === 0) {
    return { percentage: 0, matchedSkills: [], missingSkills: jobSkills || [] };
  }

  // Normalize skills for comparison
  const normalizedUserSkills = userSkills.map(s => s.toLowerCase().trim());
  const normalizedJobSkills = jobSkills.map(s => s.toLowerCase().trim());

  const matchedSkills = [];
  const missingSkills = [];

  normalizedJobSkills.forEach(jobSkill => {
    if (normalizedUserSkills.includes(jobSkill)) {
      matchedSkills.push(jobSkill);
    } else {
      missingSkills.push(jobSkill);
    }
  });

  const percentage = Math.round((matchedSkills.length / normalizedJobSkills.length) * 100);

  return {
    percentage,
    matchedSkills,
    missingSkills,
  };
};

const rankJobs = (jobs, userSkills) => {
  return jobs.map(job => {
    const matchData = calculateMatchPercentage(userSkills, job.requiredSkills);
    return {
      ...job.toObject(),
      matchPercentage: matchData.percentage,
      matchedSkills: matchData.matchedSkills,
      missingSkills: matchData.missingSkills,
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);
};

module.exports = { calculateMatchPercentage, rankJobs };