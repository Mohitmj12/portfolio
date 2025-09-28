/**
 * PORTFOLIO CONTENT MANAGEMENT SYSTEM
 * 
 * This file controls all the content on your portfolio website.
 * Simply edit the values below to update your portfolio without touching the code!
 * 
 * HOW TO USE:
 * 1. Update personal information in the 'personalInfo' section
 * 2. Add/remove skills in the 'skillCategories' section
 * 3. Add/remove projects in the 'projects' section
 * 4. Update education/experience in the 'education' section
 * 5. Customize colors and themes in the 'themeConfig' section
 * 
 * VIDEO SETUP:
 * - Add video URLs to the 'videoUrl' field in projects
 * - Videos will play on hover automatically
 * - Leave 'videoUrl' empty ('') if no video is available
 * - Supported formats: MP4 (recommended), WebM, OGV
 * 
 * TIPS:
 * - Use high-quality videos (1080p recommended)
 * - Keep video files under 50MB for better performance
 * - Videos should be 10-30 seconds long for best UX
 * - Test video URLs before adding them
 */

export const personalInfo = {
  name: "Mohit Joshi",
  tagline: "Data Analyst & Developer",
  rotatingWords: ["Analytics", "Machine Learning", "Web Development"],
  location: "Dehradun, Uttarakhand, India",
  email: "mayankmoot123@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohit-joshi-84695831a/",
  github: "https://github.com/Mohitmj12"
};

// Skills organized by categories for better management
export const skillCategories = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Python', proficiency: 92, icon: 'Code', color: 'from-blue-500 to-blue-700' },
      { name: 'Java', proficiency: 82, icon: 'Coffee', color: 'from-orange-500 to-red-600' },
      { name: 'C++', proficiency: 88, icon: 'Terminal', color: 'from-purple-500 to-purple-700' },
      { name: 'C', proficiency: 85, icon: 'Cpu', color: 'from-gray-500 to-gray-700' },
      { name: 'JavaScript', proficiency: 87, icon: 'Globe', color: 'from-yellow-500 to-yellow-600' }
    ]
  },
  {
    category: 'Web Technologies',
    skills: [
      { name: 'HTML', proficiency: 95, icon: 'FileText', color: 'from-orange-500 to-orange-600' },
      { name: 'CSS', proficiency: 90, icon: 'Palette', color: 'from-blue-500 to-cyan-500' },
      { name: 'React.js', proficiency: 85, icon: 'Component', color: 'from-cyan-500 to-blue-500' }
    ]
  },
  {
    category: 'Data & Analytics',
    skills: [
      { name: 'SQL', proficiency: 90, icon: 'Database', color: 'from-green-500 to-teal-600' },
      { name: 'Power BI', proficiency: 85, icon: 'BarChart3', color: 'from-yellow-500 to-orange-500' },
      { name: 'Tableau', proficiency: 80, icon: 'TrendingUp', color: 'from-indigo-500 to-purple-600' },
      { name: 'Excel', proficiency: 88, icon: 'Sheet', color: 'from-green-600 to-green-700' }
    ]
  }
];

// Legacy skills array for backward compatibility
export const skills = skillCategories.flatMap(category => 
  category.skills.map(skill => ({ name: skill.name, proficiency: skill.proficiency }))
);

export const projects = [
  {
    id: 1,
    title: 'Fake News Detection',
    subtitle: 'Machine Learning Project',
    description: 'Built an advanced ML model using Python and Natural Language Processing to detect fake news with 94% accuracy. Implemented feature extraction techniques and trained multiple algorithms to classify news articles.',
    role: 'ML Engineer & Data Scientist',
    tools: ['Python', 'Scikit-learn', 'NLTK', 'Pandas', 'NumPy'],
    results: '94% accuracy rate with over 10,000 articles tested',
    demoUrl: '#',
    codeUrl: '#',
    videoUrl: '', // Add your project demo video URL here
    style: 'navan' as const
  },
  {
    id: 2,
    title: 'News Application',
    subtitle: 'Full-Stack Web Development',
    description: 'Developed a responsive news aggregator using React.js and modern web technologies. Features real-time news updates, category filtering, and personalized reading preferences.',
    role: 'Full-Stack Developer',
    tools: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    results: 'Deployed with 99.9% uptime and responsive design',
    demoUrl: '#',
    codeUrl: '#',
    videoUrl: '', // Add your project demo video URL here
    style: 'mesh' as const
  },
  {
    id: 3,
    title: 'Power BI Dashboard',
    subtitle: 'Business Intelligence & Analytics',
    description: 'Created comprehensive business intelligence dashboards for data-driven decision making. Transformed raw data into actionable insights with interactive visualizations and KPI tracking.',
    role: 'Business Intelligence Analyst',
    tools: ['Power BI', 'SQL Server', 'DAX', 'Power Query', 'Excel'],
    results: '40% improvement in reporting efficiency',
    demoUrl: '#',
    codeUrl: '#',
    videoUrl: '', // Add your project demo video URL here
    style: 'navan' as const
  },
  {
    id: 4,
    title: 'Google Data Analytics Capstone',
    subtitle: 'Coursera Certification Project',
    description: 'Completed comprehensive data analysis case study as part of Google Data Analytics Certificate. Performed end-to-end analysis from data collection to actionable business recommendations.',
    role: 'Data Analyst',
    tools: ['R', 'SQL', 'Tableau', 'Google Sheets', 'Statistical Analysis'],
    results: 'Professional certification with industry recognition',
    demoUrl: '#',
    codeUrl: '#',
    videoUrl: '', // Add your project demo video URL here
    style: 'mesh' as const
  }
];

export const education = [
  {
    type: 'education' as const,
    title: 'BTech Computer Science & Engineering',
    institution: 'Graphic Era Hill University',
    period: '2022 - 2026',
    description: 'Specialized in Data Structures, Algorithms, Machine Learning, and Software Engineering. Maintained strong academic performance while working on multiple projects.'
  },
  {
    type: 'certification' as const,
    title: 'Google Data Analytics Certificate',
    institution: 'Coursera',
    period: '2024',
    description: 'Comprehensive program covering data analysis, visualization, and business intelligence. Completed hands-on projects using R, SQL, and Tableau.'
  },
  {
    type: 'experience' as const,
    title: 'Strategy & Consulting Intern',
    institution: 'Accenture',
    period: '2024',
    description: 'Worked on data-driven business solutions and strategic consulting projects. Gained experience in client interaction and project management.'
  }
];

// Theme customization
export const themeConfig = {
  colors: {
    primary: '#030213',
    secondary: '#e9ebef',
    accent: '#7c77c6',
    gradient: {
      navan: 'from-purple-50 via-blue-50 to-pink-50',
      navanDark: 'from-purple-950/20 via-blue-950/20 to-pink-950/20',
      mesh: 'from-gray-900 via-black to-gray-900',
      meshAccent: 'from-green-500 to-blue-500'
    }
  }
};