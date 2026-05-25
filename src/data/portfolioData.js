export const navLinks = ['About', 'Skills', 'Projects', 'Achievements', 'Contact'];

export const hero = {
  badge: 'Open for Full Stack Roles · 2028 Batch',
  name: 'SaiGanesh',
  surname: 'Bangaru.',
  role: '// Full Stack Engineer & CS Undergrad @ IIIT Sri City',
  desc: 'Building scalable backends, reactive frontends, and systems that actually work at scale. CGPA 9.06.',
};

export const education = {
  institution: 'Indian Institute of Information Technology, Sri City',
  degree: 'Bachelor of Technology · Computer Science',
  period: '2024 – 2028',
  cgpa: '9.06',
  courses: ['DSA', 'DBMS', 'OOP', 'OS', 'Software Engineering', 'CCN', 'Probability & Stats', 'Calculus'],
};

export const aboutCards = [
  {
    icon: '⚙️',
    title: 'Backend Systems',
    desc: 'Expert at microservices, REST APIs, event-driven architecture with RabbitMQ, Redis caching, and Docker containerisation.',
  },
  {
    icon: '🎨',
    title: 'Frontend Engineering',
    desc: 'Crafting responsive, dynamic UIs with React.js — dark/light modes, real-time interfaces, and clean component architecture.',
  },
  {
    icon: '🤖',
    title: 'Machine Learning',
    desc: 'Applied ML with Scikit-learn, Pandas, NLTK — from recommendation engines to classification models deployed on Streamlit.',
  },
  {
    icon: '🧩',
    title: 'Problem Solving',
    desc: '150+ DSA problems solved on LeetCode. Strong fundamentals in algorithms, data structures, and systems design thinking.',
  },
];

export const skillGroups = [
  {
    label: 'Languages',
    skills: [
      { name: 'C++', accent: true },
      { name: 'JavaScript', accent: true },
      { name: 'TypeScript', accent: true },
      { name: 'Python', accent: true },
      { name: 'Java', accent: false },
      { name: 'C', accent: false },
    ],
  },
  {
    label: 'Web & Backend',
    skills: [
      { name: 'React.js', accent: true },
      { name: 'Node.js', accent: true },
      { name: 'Express.js', accent: true },
      { name: 'Nest.js', accent: false },
      { name: 'GraphQL', accent: false },
      { name: 'RESTful APIs', accent: false },
      { name: 'HTML / CSS', accent: false },
    ],
  },
  {
    label: 'Infra & DevOps',
    skills: [
      { name: 'Docker', accent: true },
      { name: 'Redis', accent: true },
      { name: 'RabbitMQ', accent: true },
      { name: 'MongoDB', accent: false },
      { name: 'MySQL', accent: false },
      { name: 'Git / GitHub', accent: false },
      { name: 'Linux', accent: false },
      { name: 'Postman', accent: false },
    ],
  },
  {
    label: 'Machine Learning',
    skills: [
      { name: 'Scikit-learn', accent: false },
      { name: 'Pandas', accent: false },
      { name: 'NumPy', accent: false },
      { name: 'NLTK', accent: false },
      { name: 'XGBoost', accent: false },
      { name: 'Random Forest', accent: false },
      { name: 'SVM', accent: false },
      { name: 'K-Means', accent: false },
    ],
  },
];

export const projects = [
  {
    title: 'Social Media Microservices',
    status: 'Completed',
    github: 'https://github.com/sai-ganesh-1706/SOCIAL-MEDIA-MICROSERVICES',
    live: null,
    bullets: [
      'Scalable backend using dedicated microservices for auth, posts, media, search, and an API Gateway',
      'JWT authentication, Redis-backed rate limiting & caching, reverse proxy routing for security and performance',
      'RabbitMQ for async event-driven inter-service communication ensuring loose coupling',
      'Containerised all services with Docker for independent deployment and horizontal scaling',
    ],
    tech: ['Express.js', 'MongoDB', 'Redis', 'RabbitMQ', 'Docker'],
  },
  {
    title: 'MessBuddy',
    status: 'Ongoing',
    github: 'https://github.com/sai-ganesh-1706/MessBuddy',
    live: 'https://mess-buddy-omega.vercel.app/',
    bullets: [
      'Full-stack mess management platform serving 2000+ students with daily meal ratings and rebate requests',
      'Responsive React.js frontend with dark/light themes, dynamic components, real-time meal feedback',
      'RESTful Node.js + Express + MongoDB backend with rating aggregation and time-restricted voting windows',
      'Role-based admin dashboard for rebate review, approval, and rejection workflows',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'Movie Recommender System',
    status: 'Live',
    github: 'https://github.com/sai-ganesh-1706/Movie-Recommender-System',
    live: 'https://movie-recommender-system-ganesh.streamlit.app/',
    bullets: [
      'Content-based recommender on TMDB 5000 dataset — genres, keywords, cast, crew via Bag of Words + CountVectorizer',
      'Cosine similarity across 5000+ movies for top-5 recommendations; Porter Stemming for text normalisation',
      'Real-time poster fetching via TMDB API; model serialised with pickle for fast inference',
      'Deployed as interactive Streamlit web app',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NLTK', 'Streamlit'],
  },
  {
    title: 'CareerNest -- College Placement & Internship Portal',
    status: 'Completed',
    github: 'https://github.com/IIIT-Sricity-FSD-2024-2028/5_CareerNest',
    live: null,
    bullets: [
      'Led development of a full-stack placement and internship management platform connecting students, recruiters, alumni, and placement coordinators',
      'Designed scalable workflows for job postings, applications, recruiter screening, candidate shortlisting, and alumni referrals',
      'Architected database schema and backend modules for structured recruitment and application tracking',
      'Implemented secure authentication, role-based dashboards, and workflow-driven recruitment operations',
    ],
    tech: ['JavaScript', 'Nest.js', 'MongoDB'],
  },
];

export const achievements = [
  {
    icon: '🏆',
    text: 'Hackathon Winner — Rs. 2,000 prize at Abhisarga Hackathon, IIIT Sri City for building an AI-Powered Interview Assistant',
  },
  {
    icon: '🌐',
    text: 'Backend & DevOps Core Member — Google Developer Groups (GDG) on Campus',
  },
  {
    icon: '⚡',
    text: 'Web Development Core Member — Epoch, Tech Club of IIIT Sri City',
  },
  {
    icon: '☁️',
    text: 'Google Cloud Computing Program (GCCP) — Earned badges in Cloud Computing and Generative AI',
  },
  {
    icon: '🧮',
    text: '150+ DSA Problems Solved on LeetCode and competitive programming platforms',
  },
];

export const contact = {
  email: 'saiganesh.b24@iiits.in',
  phone: '+91 83282 16861',
  linkedin: 'https://www.linkedin.com/in/sai-ganesh-bangaru-2a9760355/',
  github: 'https://github.com/sai-ganesh-1706',
  leetcode: 'https://leetcode.com/u/saiganesh_1706',
};
