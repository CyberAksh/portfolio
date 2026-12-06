export const PROFILE = {
  brand: 'Akash.dev',
  name: 'Akash Kumar',
  badge: 'Open to Graduate Engineer Trainee & Internship Opportunities',
  headline: "Hi, I'm Akash Kumar",
  subHeadline:
    'B.Tech Computer Engineering Student | Software Development & Cyber Security Enthusiast',
  shortBio:
    'Dedicated Computer Engineering student passionate about Software Development, Cyber Security, and Problem Solving. Experienced in Python, C, C++, and Data Structures & Algorithms, focused on building real-world technical solutions.',
  photoUrl: `${import.meta.env.BASE_URL}profile.jpg`,
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  email: 'akash19331203@gmail.com',
  phone: '+91 8168525319',
  phoneHref: 'tel:+918168525319',
  location: 'Sector 26, Panchkula, Haryana',
  aboutLocation: 'Panchkula, Haryana, India',
  socials: {
    github: 'https://github.com/CyberAksh',
    // TODO: Replace '#' with your LinkedIn profile URL
    linkedin: '#',
  },
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'location',
    label: 'Location',
    value: 'Panchkula, Haryana, India',
    icon: 'MapPin',
  },
  {
    id: 'degree',
    label: 'Degree',
    value: 'B.Tech Computer Engineering (3rd Sem)',
    icon: 'GraduationCap',
  },
  {
    id: 'languages',
    label: 'Languages',
    value: 'English, Hindi',
    icon: 'Languages',
  },
  {
    id: 'interests',
    label: 'Interests',
    value:
      'Software Development, Cyber Security, Competitive Programming, AI, Athletics, Debating',
    icon: 'Sparkles',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    accent: 'cyan',
    skills: ['Python', 'C', 'C++'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    icon: 'Cpu',
    accent: 'indigo',
    skills: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    accent: 'cyan',
    skills: ['Git & GitHub', 'VS Code', 'Microsoft Office'],
  },
  {
    id: 'interests',
    title: 'Areas of Interest',
    icon: 'ShieldCheck',
    accent: 'indigo',
    skills: [
      'Software Development',
      'Cyber Security',
      'Competitive Programming',
      'Artificial Intelligence (AI)',
    ],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    icon: 'Users',
    accent: 'cyan',
    skills: ['Leadership', 'Communication', 'Problem Solving', 'Time Management', 'Teamwork'],
  },
];

export const PROJECTS = [
  {
    id: 'exoplanet-dashboard',
    title: 'Exoplanet Dashboard',
    subtitle: 'Data Analytics & Space Telemetry',
    techStack: ['Python', 'Data Visualization', 'NASA Open Data'],
    description:
      'An interactive dashboard that presents information about exoplanets and Earth-like (Earth 2.0) candidates, built using official datasets collected from the NASA website.',
    // TODO: Replace '#' with your live demo URL if deployed
    githubUrl: 'https://github.com/CyberAksh/exoplanet-dashboard',
    liveUrl: '#',
    highlight: 'NASA Open Data Integration',
  },
  {
    id: 'expert-career-guidance',
    title: 'Expert Career Guidance System',
    subtitle: 'Rule-Based Inference Engine',
    techStack: ['Prolog', 'Expert Systems', 'AI Logic'],
    description:
      'A rule-based expert system designed to analyze student interests and recommend the most suitable career paths.',
    // TODO: Replace '#' with your actual repository and live demo URLs
    githubUrl: '#',
    liveUrl: '#',
    highlight: 'Declarative AI Logic',
  },
];

export const EXPERIENCES = [
  {
    id: 'google-student-ambassador',
    role: 'Google Student Ambassador',
    organization: 'Google Developer Student Programs',
    duration: '6 Months',
    category: 'Internship / Tech Program',
    categoryType: 'internship',
    description:
      'Represented Google programs on campus, fostered technical community growth, and guided peers in modern developer technologies.',
  },
  {
    id: 'campus-ambassador-ecell',
    role: 'Campus Ambassador',
    organization: 'E-Cell, IIT Bombay',
    duration: 'Campus Tenure',
    category: 'Internship / Ambassador',
    categoryType: 'internship',
    description:
      'Promoted entrepreneurship initiatives and coordinated student engagement activities across campus.',
  },
  {
    id: 'head-boy-kv',
    role: 'Head Boy & School Vice Captain (Class XI)',
    organization: 'Kendriya Vidyalaya ITBP Bhanu, Panchkula',
    duration: 'Academic Term',
    category: 'Leadership',
    categoryType: 'leadership',
    description:
      'Led the student council, organized major school events, and promoted teamwork across student bodies.',
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Engineering',
    institution: 'Shri Vishwakarma Skill University, Haryana',
    period: '2025 – 2029',
    status: 'Pursuing, 3rd Semester',
    score: null,
  },
  {
    id: 'class-xii',
    degree: 'Class XII (CBSE)',
    institution: 'Kendriya Vidyalaya ITBP Bhanu, Panchkula',
    period: '2025',
    status: 'Completed',
    score: 'Score: 88%',
  },
  {
    id: 'class-x',
    degree: 'Class X (CBSE)',
    institution: 'Kendriya Vidyalaya ITBP Bhanu, Panchkula',
    period: '2023',
    status: 'Completed',
    score: 'Score: 84%',
  },
];

export const ACHIEVEMENTS = {
  title: 'Certifications & Co-Curricular Achievements',
  description:
    'Awarded multiple certificates in Athletics, Debates, and Skit Competitions; consistently active in technical, cultural, and leadership initiatives.',
  tags: ['Athletics', 'Debates', 'Skit Competitions', 'Technical & Cultural Leadership'],
};
