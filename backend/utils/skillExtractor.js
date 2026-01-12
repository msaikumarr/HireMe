const COMMON_SKILLS = [
  // Programming Languages
  'JavaScript', 'Python', 'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Swift', 'Kotlin',
  'TypeScript', 'Rust', 'Scala', 'R', 'MATLAB', 'Perl', 'Dart', 'SQL',
  
  // Frontend
  'React', 'Angular', 'Vue.js', 'HTML', 'CSS', 'SASS', 'LESS', 'Bootstrap', 'Tailwind',
  'Material-UI', 'jQuery', 'Redux', 'Webpack', 'Next.js', 'Gatsby',
  
  // Backend
  'Node.js', 'Express.js', 'Django', 'Flask', 'Spring Boot', 'Laravel', 'ASP.NET',
  'FastAPI', 'Rails', 'NestJS',
  
  // Databases
  'MongoDB', 'MySQL', 'PostgreSQL', 'Oracle', 'SQL Server', 'Redis', 'Cassandra',
  'DynamoDB', 'Firebase', 'SQLite', 'MariaDB',
  
  // Cloud & DevOps
  'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'GitHub',
  'GitLab', 'CI/CD', 'Terraform', 'Ansible',
  
  // Mobile Development
  'React Native', 'Flutter', 'Android', 'iOS', 'Xamarin',
  
  // Data Science & AI
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy',
  'Scikit-learn', 'Keras', 'NLP', 'Computer Vision', 'Data Analysis', 'Statistics',
  
  // Testing
  'Jest', 'Mocha', 'Selenium', 'Cypress', 'JUnit', 'PyTest', 'Unit Testing',
  
  // Other Tools & Concepts
  'REST API', 'GraphQL', 'Microservices', 'Agile', 'Scrum', 'JIRA', 'Postman',
  'Linux', 'Bash', 'PowerShell', 'API Development', 'OAuth', 'JWT',
  'Blockchain', 'Solidity', 'Web3', 'Excel', 'Power BI', 'Tableau',
  
  // Soft Skills
  'Communication', 'Leadership', 'Problem Solving', 'Team Work', 'Time Management',
  'Project Management', 'Critical Thinking', 'Adaptability',
];

const extractSkills = (text) => {
  if (!text) return [];

  const textUpper = text.toUpperCase();
  const foundSkills = new Set();

  COMMON_SKILLS.forEach(skill => {
    const skillUpper = skill.toUpperCase();
    const regex = new RegExp(`\\b${skillUpper.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    
    if (regex.test(textUpper)) {
      foundSkills.add(skill);
    }
  });

  return Array.from(foundSkills);
};

const normalizeSkill = (skill) => {
  const skillMap = {
    'REACTJS': 'React',
    'REACT.JS': 'React',
    'NODEJS': 'Node.js',
    'NODE': 'Node.js',
    'VUEJS': 'Vue.js',
    'VUE': 'Vue.js',
    'EXPRESSJS': 'Express.js',
    'EXPRESS': 'Express.js',
    'MONGODB': 'MongoDB',
    'MONGO': 'MongoDB',
    'POSTGRESQL': 'PostgreSQL',
    'POSTGRES': 'PostgreSQL',
    'JAVASCRIPT': 'JavaScript',
    'JS': 'JavaScript',
    'TYPESCRIPT': 'TypeScript',
    'TS': 'TypeScript',
  };

  const normalized = skill.toUpperCase().replace(/[.\s-]/g, '');
  return skillMap[normalized] || skill;
};

module.exports = { extractSkills, normalizeSkill, COMMON_SKILLS };
