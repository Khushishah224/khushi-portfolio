import excellenceCertificateUrl from './assets/media/Cerificate_of_Excellence.pdf';

export const profile = {
  name: 'Khushi Shah',
  fullName: 'Khushi Jayeshkumar Shah',
  role: 'Full Stack Developer',
  degree: 'M.Tech Data Science Student',
  intro:
    'I’m a Full Stack Developer with 18 months of industry experience, now pursuing a Master’s in Data Science. I’m building on that foundation through study and projects in machine learning, computer vision, and data-driven applications.',
  availability: 'Open to software engineering opportunities',
  location: 'Gandhinagar / Ahmedabad, India',
  email: 'khushijayeshshah@gmail.com',
  phone: '+91 6354862202',
  github: 'https://github.com/Khushishah224',
  linkedin: 'https://www.linkedin.com/in/khushi-shah-462343259/',
};

export const experience = [
  {
    role: 'Full Stack Developer Intern',
    period: 'December 2024 — April 2025',
    location: 'Ahmedabad, Gujarat',
    milestone: 'First role',
    summary:
      'Started with feature implementation, product prototyping and software quality while learning the complete product lifecycle.',
    contributions: [
      'Analyzed requirements and planned features with product stakeholders',
      'Implemented Redux state management, code splitting and lazy loading',
      'Performed manual functional, integration, regression and API testing',
      'Built a product prototype with React.js, Express.js and MongoDB',
    ],
  },
  {
    role: 'Full Stack Developer',
    period: 'May 2025 — May 2026',
    location: 'Ahmedabad, Gujarat',
    milestone: 'Career progression',
    summary:
      'Progressed into a full-time role, building and delivering real-world applications across frontend, backend, integrations and quality workflows.',
    contributions: [
      'Led end-to-end development within a 4–5 member team',
      'Delivered branch setup, menus, table management, ordering and cross-branch analytics',
      'Implemented role-based access control and MySQL transaction handling',
      'Co-led an AI-powered learning management system with adaptive feedback',
      'Improved First Contentful Paint by approximately 70%',
      'Built Gemini-powered quiz generation across 8+ question types',
    ],
  },
];

export const achievements = [
  {
    title: 'Certificate of Excellence',
    organization: 'Excelsior Technologies',
    milestone: '18-month recognition',
    description:
      'Recognized for outstanding performance and contributions to my work, marking the completion of 18 months at Excelsior Technologies.',
    certificateUrl: excellenceCertificateUrl,
  },
];

export const projects = [
  {
    id: 'mannmitra',
    title: 'MannMitra',
    eyebrow: 'AI productivity',
    category: 'AI / ML',
    tagline: 'A sentiment-aware AI for productivity and motivation.',
    description:
      'A multilingual NLP productivity assistant that adapts guidance to mood, manages conflicts and supports smarter task decisions.',
    stack: ['React.js', 'FastAPI', 'MongoDB', 'HuggingFace', 'TextBlob', 'Fuzzy Logic'],
    features: ['Mood-aware guidance', 'Smart task rescheduling', 'Conflict detection', 'JWT authentication'],
    live: 'https://mann-mitra-a-sentiment-aware-ai-for-virid.vercel.app/',
    github: 'https://github.com/Khushishah224/MannMitra-A-Sentiment-Aware-AI-for-Productivity-and-Motivation',
    accent: '#d5a6ff',
    visual: 'orbit',
  },
  {
    id: 'bookvista',
    title: 'BookVista',
    eyebrow: 'Machine learning',
    category: 'Data Science',
    tagline: 'Finding the right book, one signal at a time.',
    description:
      'A recommendation system combining popularity signals, collaborative patterns and cosine-similarity matching.',
    stack: ['Python', 'Flask', 'Scikit-learn', 'HTML', 'CSS', 'Bootstrap'],
    features: ['Popularity recommendations', 'Collaborative filtering', 'Cosine similarity'],
    live: 'https://book-vista.vercel.app/',
    github: 'https://github.com/Khushishah224/BookVista',
    accent: '#b9c7a5',
    visual: 'shelf',
  },
  {
    id: 'visionmetrix',
    title: 'VisionMetrix',
    eyebrow: 'Computer vision',
    category: 'Computer Vision',
    tagline: 'Measurement and analytics, seen through software.',
    description:
      'A vision platform using calibrated perspectives and OpenCV to measure objects, analyze shapes and switch measurement units.',
    stack: ['Python', 'OpenCV', 'FastAPI', 'React.js'],
    features: ['Homography calibration', 'Automated/manual measurement', 'Shape analysis', 'Webcam support'],
    live: 'https://visionmetrix.vercel.app/',
    github: 'https://github.com/Khushishah224/VisionMetrix',
    accent: '#90b7ad',
    visual: 'grid',
  },
  {
    id: 'treevision',
    title: 'TreeVision',
    eyebrow: 'Data structures',
    category: 'Full Stack',
    tagline: 'Make binary search trees understandable step by step.',
    description:
      'An interactive BST visualizer for CRUD operations, traversals and algorithm tracing with animated state changes.',
    stack: ['React.js', 'Express.js', 'react-d3-tree', 'JavaScript'],
    features: ['CRUD operations', 'Traversal tracing', 'Subtree/range analysis', 'Complexity analysis'],
    live: 'https://tree-vision-red.vercel.app/',
    github: 'https://github.com/Khushishah224/TreeVision',
    accent: '#c4a8f7',
    visual: 'tree',
  },
];

export const skillGroups = [
  { label: 'Languages', items: ['Python', 'Java', 'JavaScript', 'SQL'] },
  { label: 'Frontend', items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'Django', 'FastAPI'] },
  { label: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'] },
  { label: 'Data Science', items: ['Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'] },
  { label: 'Vision & Tools', items: ['OpenCV', 'Git', 'REST APIs', 'Redux', 'JWT'] },
];

export const education = [
  {
    institution: 'Pandit Deendayal Energy University',
    degree: 'M.Tech in Data Science',
    period: '2026–2028',
    location: 'Gandhinagar, Gujarat',
  },
  {
    institution: 'L.J. Institute of Engineering and Technology',
    degree: 'B.E. in Computer Science and Engineering',
    period: '2022–2026',
    location: 'Ahmedabad, Gujarat',
    detail: 'CGPA 8.54',
  },
];

export const certifications = [
  { name: 'Machine Learning with Python', issuer: 'IBM', status: 'Verified record pending' , credential_link: 'https://www.coursera.org/account/accomplishments/verify/HERZERCZH7QC' },
  { name: 'Exploratory Data Analysis for Machine Learning — With Honors', issuer: 'IBM', status: 'Verified record pending', credential_link: 'https://www.coursera.org/account/accomplishments/verify/PDHMRSRR3TYD' },
  { name: 'Building Generative AI-Powered Applications with Python', issuer: 'IBM', status: 'Verified record pending', credential_link: 'https://www.coursera.org/account/accomplishments/verify/V93I80PO5F0B' },
  { name: 'AWS Cloud Technical Essentials', issuer: 'Amazon Web Services', status: 'Verified record pending' , credential_link: 'https://www.coursera.org/account/accomplishments/verify/87UDMCVHA0I2' },
  { name: 'University of Pennsylvania — Inheritance and Data Structures in Java', issuer: 'University of Pennsylvania', status: 'Verified record pending', credential_link: 'https://www.coursera.org/account/accomplishments/verify/P24NU4R2J4NX?utm_source=mobile&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course' },
  { name: 'HTML, CSS, and JavaScript for Web Developers', issuer: 'The Johns Hopkins University', status: 'Verified record pending', credential_link: 'https://www.coursera.org/account/accomplishments/verify/G47QJU78AK2A' },
];
