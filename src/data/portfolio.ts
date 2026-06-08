export const personalInfo = {
  name: 'Delish Kumar R',
  title: 'Full Stack Developer',
  location: 'Chennai, India',
  email: 'delishkumarr@gmail.com',
  phone: '+91 9361430032',
  summary:
    'Motivated Full Stack Developer with 2 years of experience in React, Spring Boot, and Databases. Passionate about learning, delivering quality solutions, and contributing to team success. Skilled in problem-solving, clean coding, and adapting quickly in dynamic, fast-paced environments.',
}

export const skills = [
  { category: 'Frontend', items: ['React.js', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'Material UI', 'Redux Toolkit', 'Axios'] },
  { category: 'Backend', items: ['Spring Boot', 'Java', 'REST API Development', 'JWT', 'OAuth2', 'WebSocket'] },
  { category: 'Database', items: ['MySQL', 'MongoDB', 'MS SQL Server', 'PostgreSQL'] },
  { category: 'Tools & Others', items: ['Git', 'GitHub', 'GitLab', 'Postman', 'Apache Kafka', 'Azure Blob Storage', 'SDLC'] },
]

export const experience = {
  company: 'Cavin Infotech Private Limited',
  role: 'Full Stack Developer',
  period: 'June 2024 – Present',
  highlights: [
    'Developed and maintained full-stack web applications using React and Spring Boot to build scalable, user-friendly business solutions.',
    'Designed and implemented RESTful APIs, integrated frontend with backend services, and managed secure authentication using JWT and role-based access control.',
    'Built responsive UI components, reusable modules, and dynamic workflows using React, TypeScript, and Redux Toolkit.',
    'Developed and optimized database operations using MySQL / PostgreSQL, including query optimization and performance tuning.',
    'Participated in requirement analysis, bug fixing, testing, production deployments, and issue resolution.',
    'Collaborated with cross-functional teams in Agile/Scrum environments using Git, GitHub, and Postman.',
  ],
}

export const projects = [
  {
    name: 'MyTheron – Resource Management Platform',
    description:
      'Full-stack platform to manage job requisitions, approvals, recruiter assignments, and candidate tracking with role-based access. Features secure JWT login, real-time WebSocket updates, and email notifications.',
    tech: ['Spring Boot', 'React', 'TypeScript', 'MUI', 'JWT', 'Redux Toolkit', 'MongoDB', 'Azure Blob Storage', 'WebSocket'],
    color: '#D4726A',
    gradient: 'linear-gradient(135deg, #D4726A 0%, #E8A598 100%)',
  },
  {
    name: 'Traceability – Inventory Management',
    description:
      'Inventory management system to track raw materials in a factory — rack-wise placement, quantity (kg), usage, and remaining stock with validations and secure access.',
    tech: ['Spring Boot', 'React', 'TypeScript', 'JWT', 'Redux Toolkit', 'MySQL', 'REST API'],
    color: '#b026ff',
  },
  {
    name: 'Safety Dashboard',
    description:
      'Dashboard displaying CSR safety event data with financial year–wise reports and analytics from complex relational tables, with role-based secure access.',
    tech: ['Spring Boot', 'React', 'TypeScript', 'JWT', 'MS SQL Server', 'Axios'],
    color: '#B8A9C9',
    gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
  },
  {
    name: 'Zoho CRM Integration',
    description:
      'Backend service to push internal sales data to Zoho CRM using Spring Boot REST APIs with OAuth2 and JWT security, including validation, error handling, logging, and email notifications.',
    tech: ['Spring Boot', 'Java', 'JWT', 'OAuth2', 'Zoho CRM APIs', 'MSSQL', 'SMTP'],
    color: '#C4A882',
    gradient: 'linear-gradient(135deg, #C4A882 0%, #E0C9A8 100%)',
  },
]

export const marqueeItems = [
  'React', 'Spring Boot', 'TypeScript', 'MongoDB', 'MySQL', 'Redux Toolkit', 'REST APIs', 'JWT', 'WebSocket', 'Azure',
]

export const education = {
  degree: 'Bachelor of Engineering – Computer Science',
  institution: 'St. Joseph Institute of Technology, Chennai',
  period: '2020 – 2024',
  grade: '8.9 CGPA',
}

export const certifications = [
  'J2EE – Wipro Talent Next Programming',
  'Essentials in Python – Cisco Networking Academy',
  'Business English Certification',
]

export const achievements = [
  { label: 'LeetCode Problems', value: '105+', detail: 'Strengthening problem-solving & algorithmic skills' },
  { label: 'HackerRank Java', value: 'Silver', detail: '118.83 points achieved' },
  { label: 'SkillRack Problems', value: '1070+', detail: 'Enhanced coding proficiency & logical thinking' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]
