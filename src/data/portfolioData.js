import projectPlaceholder1 from '../assets/project-placeholder-1.svg';
import projectPlaceholder2 from '../assets/project-placeholder-2.svg';
import projectPlaceholder3 from '../assets/project-placeholder-3.svg';

/**
 * Central configuration for Avenash K.'s portfolio.
 * Update placeholder values (profile photo, internship dates, project entries,
 * and social/email links) directly in this file.
 */
export const PROFILE = {
  name: 'Avenash K.',
  monogram: 'AK',
  title: 'Artificial Intelligence & Machine Learning Student',
  introduction:
    "I'm an Artificial Intelligence and Machine Learning student passionate about technology, programming, and solving real-world problems. I enjoy exploring emerging technologies, developing practical applications, and continuously improving my technical skills.",
  // Replace profilePlaceholder with an imported photo (e.g. import photo from '../assets/avenash.jpg')
  photoUrl: '/avenash-profile.jpeg',
  photoAlt: 'Portrait of Avenash K., Artificial Intelligence and Machine Learning Student',
  resumePath: '/Avenash_K_Resume.pdf',
  resumeFileName: 'Avenash_K_Resume.pdf',
};

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export const EDUCATION = [
  { level: 'College', title: 'Engineering Graduate', institution: 'Sri Sairam College of Engineering' },
  { level: 'School', title: 'Higher Secondary', institution: 'St Johns Matriculation Higher Secondary School' },
];

export const ABOUT = {
  heading: 'About Me',
  content:
    "I'm an AI & ML student interested in Artificial Intelligence, Machine Learning, software development, and modern web technologies. I enjoy learning new technologies and applying my knowledge to practical projects.",
  focusAreas: [
    {
      title: 'Artificial Intelligence & ML',
      detail: 'Exploring machine learning concepts and data-driven problem solving.',
    },
    {
      title: 'Software Development',
      detail: 'Writing structured, reliable programs in Python, Java, and C.',
    },
    {
      title: 'Modern Web Technologies',
      detail: 'Building responsive, clean user interfaces with HTML, CSS, JavaScript, and React.js.',
    },
    {
      title: 'Practical Application',
      detail: 'Continuously learning new tools and applying concepts to real-world projects.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    category: 'Programming',
    description: 'Core languages for problem solving and software foundations',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Java', iconKey: 'java' },
      { name: 'C', iconKey: 'c' },
    ],
  },
  {
    category: 'Frontend Development',
    description: 'Building clean, responsive, and interactive web interfaces',
    items: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    description: 'Data analysis, visualization, and machine learning foundations',
    items: [
      { name: 'Artificial Intelligence', iconKey: 'ai' },
      { name: 'Machine Learning', iconKey: 'ml' },
      { name: 'NumPy', iconKey: 'numpy' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'Matplotlib', iconKey: 'matplotlib' },
    ],
  },
  {
    category: 'Tools & Technologies',
    description: 'Version control, development environment, and cloud basics',
    items: [
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'AWS Fundamentals', iconKey: 'aws' },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'AI & ML Intern',
    company: 'Prolync Private Limited',
    companyWebsite: 'https://www.prolync.in/',
    companyProfile: 'A technology company building AI-powered solutions, digital products, and scalable software platforms.',
    companyFocus: ['AI & ML', 'Software platforms', 'Digital solutions'],
    // Keep dates editable until exact internship dates are finalized
    dates: 'Start Date – End Date (Editable)',
    status: 'Internship',
    description: [
      'Exploring practical applications of Artificial Intelligence and Machine Learning.',
      'Learning industry workflows and modern technologies.',
      'Developing technical and problem-solving skills.',
      'Understanding real-world AI and ML applications.',
    ],
  },
];

/**
 * Editable placeholder projects.
 * Add your real GitHub repository URL (`repoUrl`) and optional Live Demo URL (`liveUrl`)
 * when your project details are ready. Leave empty string "" to avoid fake links.
 */
export const PROJECTS = [
  {
    id: 'placeholder-project-1',
    title: 'Project Title 01 (Placeholder)',
    description:
      'Editable placeholder for an Artificial Intelligence or Machine Learning project. Replace with your project summary, dataset/model approach, and key outcomes.',
    thumbnail: projectPlaceholder1,
    technologies: ['Python', 'Machine Learning', 'NumPy', 'Pandas'],
    repoUrl: '',
    liveUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-project-2',
    title: 'Project Title 02 (Placeholder)',
    description:
      'Editable placeholder for a data analysis and visualization project. Update this card with your own notebook, visualizations, and repository link.',
    thumbnail: projectPlaceholder2,
    technologies: ['Python', 'Pandas', 'Matplotlib'],
    repoUrl: '',
    liveUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-project-3',
    title: 'Project Title 03 (Placeholder)',
    description:
      'Editable placeholder for a modern frontend or interactive web application built with React.js. Add your GitHub repository and live demo link when available.',
    thumbnail: projectPlaceholder3,
    technologies: ['React.js', 'JavaScript', 'CSS', 'HTML'],
    repoUrl: '',
    liveUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'ecosweep',
    title: 'EcoSweep',
    description:
      'An app that coordinates drones to clean up garbage in neglected areas, helping reduce waste and make underused spaces cleaner and more usable.',
    thumbnail: projectPlaceholder3,
    technologies: ['Drone-assisted cleanup', 'Mobile app', 'Waste management'],
    repoUrl: '',
    liveUrl: '',
    isPlaceholder: false,
  },
];

export const CONTACT = {
  heading: "Let's Connect",
  subtitle:
    "I'm always interested in learning opportunities, collaborations, and connecting with people in technology.",
  /**
   * Editable placeholder URLs & email.
   * Replace each href with your actual profile URL or email address.
   */
  socials: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/avenash-yeshwanth-a0579829a/',
      external: true,
      iconKey: 'linkedin',
      hint: 'LinkedIn (Placeholder URL — editable)',
    },
    {
      name: 'GitHub',
      href: 'https://github.com/avenashkarnanethi-web',
      external: true,
      iconKey: 'github',
      hint: 'GitHub (Placeholder URL — editable)',
    },
    {
      name: 'Gmail',
      href: 'mailto:avenashkarnanethi@gmail.com',
      external: false,
      iconKey: 'gmail',
      hint: 'Email (Placeholder address — editable)',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/your-instagram-username',
      external: true,
      iconKey: 'instagram',
      hint: 'Instagram (Placeholder URL — editable)',
    },
  ],
};
