import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WireframeIllustration } from './WireframeIllustration';
import { DynamicSectionHeader } from './DynamicSectionHeader';
import { SimpleContentEnhancer } from './SimpleImmersiveText';
import { 
  Brain, 
  Globe, 
  BarChart3, 
  Database, 
  ExternalLink, 
  Github, 
  X,
  Play,
  CheckCircle,
  Code2,
  Zap,
  LogIn,
  MessageSquare,
  DollarSign,
  Terminal,
  Monitor,
  Briefcase
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  techStack: string[];
  color: string;
  gradient: string;
  icon: React.ReactNode;
  demoUrl: string;
  githubUrl: string;
  videoUrl?: string; // Optional video URL
  videoPlaceholder: string; // Fallback gradient when no video
  category: string;
}

const projects: Project[] = [
  {
    id: 'interview-prep-ai',
    title: 'InterviewPrepAi',
    subtitle: 'AI/ML Application',
    description: 'AI-powered interview preparation app that generates questions, analyzes responses, and provides feedback with interactive session UI.',
    features: [
      'JWT authentication system',
      'Job-specific interview sessions',
      'AI-generated questions with Gemini API',
      'Pin important questions feature',
      'Explanations and persistent data saving'
    ],
    techStack: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'JWT'],
    color: '#22c55e',
    gradient: 'from-green-500 to-green-600',
    icon: <Brain className="w-8 h-8" />,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos/interview-prep-demo.mp4',
    videoPlaceholder: 'linear-gradient(45deg, #22c55e, #16a34a)',
    category: 'AI/ML'
  },
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection System',
    subtitle: 'AI/ML, Data Science, NLP',
    description: 'NLP-based system that detects fake news using a Stochastic Gradient Descent (SGD) Classifier with interactive Streamlit web app for real-time predictions and feedback loop.',
    features: [
      '97.9% classification accuracy',
      'Interactive Streamlit web app for predictions',
      'Feedback loop with user inputs to improve robustness',
      'Real-time detection of fake vs. real news articles',
      'Advanced NLP preprocessing and feature extraction'
    ],
    techStack: ['Python', 'Scikit-learn', 'pandas', 'Streamlit', 'NLP tools', 'SGD Classifier'],
    color: '#e11d48',
    gradient: 'from-rose-500 to-rose-600',
    icon: <Brain className="w-8 h-8" />,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos/fake-news-detection-demo.mp4',
    videoPlaceholder: 'linear-gradient(45deg, #e11d48, #be185d)',
    category: 'AI/ML'
  },
  {
    id: 'financial-chatbot',
    title: 'Financial Chatbot Prototype',
    subtitle: 'Data Science / AI',
    description: 'Rule-based chatbot answering basic financial queries using Apple 10-K data with hover-highlighted response UI.',
    features: [
      'Total revenue analysis',
      'Net income change calculations',
      'Average revenue & net income growth',
      'Financial summary generation',
      'Hover-highlighted response interface'
    ],
    techStack: ['Python', 'pandas', 'Excel'],
    color: '#f59e0b',
    gradient: 'from-yellow-500 to-yellow-600',
    icon: <BarChart3 className="w-8 h-8" />,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos/financial-chatbot-demo.mp4',
    videoPlaceholder: 'linear-gradient(45deg, #f59e0b, #d97706)',
    category: 'Data Science'
  },
  {
    id: 'lexical-analyzer',
    title: 'Lexical Analyzer GUI',
    subtitle: 'Software Engineering / Python',
    description: 'GUI tool for tokenizing C, C++, Java, and Python code using regex with hover-interactive token display.',
    features: [
      'Multi-language code tokenization',
      'Keywords and identifiers detection',
      'Numbers, operators, and strings parsing',
      'Comments and separators identification',
      'Invalid tokens highlighting with hover interaction'
    ],
    techStack: ['Python', 'Tkinter', 'Regex'],
    color: '#8b5cf6',
    gradient: 'from-purple-500 to-purple-600',
    icon: <Terminal className="w-8 h-8" />,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos/lexical-analyzer-demo.mp4',
    videoPlaceholder: 'linear-gradient(45deg, #8b5cf6, #7c3aed)',
    category: 'Software Engineering'
  },
  {
    id: 'login-defect-form',
    title: 'Login Defect Form',
    subtitle: 'Web Development (Frontend)',
    description: 'React project demonstrating components, state, props, and event handling with hover-interactive UI elements.',
    features: [
      'Login form with validation',
      'Add defect form functionality',
      'View defects list interface',
      'Animated background effects',
      'Hover-interactive UI elements'
    ],
    techStack: ['React.js', 'CSS', 'JavaScript'],
    color: '#3b82f6',
    gradient: 'from-blue-500 to-blue-600',
    icon: <LogIn className="w-8 h-8" />,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos/login-defect-demo.mp4',
    videoPlaceholder: 'linear-gradient(45deg, #3b82f6, #1d4ed8)',
    category: 'Web Development'
  },
  {
    id: 'news-application',
    title: 'News Application',
    subtitle: 'Web Development (Frontend)',
    description: 'Responsive news website fetching live articles from NewsAPI with interactive search, category filters, and dynamic news cards for enhanced user experience.',
    features: [
      'Fetches latest news dynamically from NewsAPI',
      'Search bar and category filters',
      'Interactive news cards with hover and click effects',
      'Responsive design for mobile, tablet, and desktop',
      'Clean UI and smooth UX'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'NewsAPI'],
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-cyan-600',
    icon: <Globe className="w-8 h-8" />,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos/news-app-demo.mp4',
    videoPlaceholder: 'linear-gradient(45deg, #06b6d4, #0891b2)',
    category: 'Web Development'
  },
  {
    id: 'netflix-landing-clone',
    title: 'Netflix Landing Page Clone',
    subtitle: 'Web Development (Frontend)',
    description: 'Responsive landing page replicating Netflix India homepage with autoplay videos on hover and interactive elements.',
    features: [
      'Hero sections with media showcases',
      'Autoplay videos on hover',
      'Interactive FAQ toggles',
      'Email subscription section',
      'Fully responsive design'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    color: '#ef4444',
    gradient: 'from-red-500 to-red-600',
    icon: <Monitor className="w-8 h-8" />,
    demoUrl: '#',
    githubUrl: '#',
    videoUrl: '/videos/netflix-clone-demo.mp4',
    videoPlaceholder: 'linear-gradient(45deg, #ef4444, #dc2626)',
    category: 'Web Development'
  }
];

export function InteractiveProjectShowcase() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [videoLoaded, setVideoLoaded] = useState<{ [key: string]: boolean }>({});
  const [videoError, setVideoError] = useState<{ [key: string]: boolean }>({});
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const handleVideoLoad = (projectId: string) => {
    setVideoLoaded(prev => ({ ...prev, [projectId]: true }));
  };

  const handleVideoError = (projectId: string) => {
    setVideoError(prev => ({ ...prev, [projectId]: true }));
  };

  const handleMouseEnter = async (projectId: string) => {
    setHoveredProject(projectId);
    const video = videoRefs.current[projectId];
    if (video && videoLoaded[projectId] && !videoError[projectId]) {
      try {
        await video.play();
      } catch (error) {
        console.log('Video autoplay failed:', error);
      }
    }
  };

  const handleMouseLeave = (projectId: string) => {
    setHoveredProject(null);
    const video = videoRefs.current[projectId];
    if (video) {
      video.pause();
      video.currentTime = 0; // Reset to beginning
    }
  };

  return (
    <>
      <DynamicSectionHeader
        icon={Briefcase}
        title="Featured Projects"
        subtitle="Interactive Showcase"
        description="A curated collection of technical expertise and innovative solutions across web development, AI/ML, and data analytics"
        id="projects"
        variant="projects"
      />
      
      <section className="py-20 bg-background relative overflow-hidden">
        {/* Wireframe Network Globe Illustration */}
        <WireframeIllustration 
          className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1/2 h-full opacity-10 hidden lg:block" 
          variant="network-globe"
          animated={true}
        />
        
        <div className="container mx-auto px-6 relative z-10">

        {/* Horizontal Scrolling Projects */}
        <div className="relative">
          {/* Scroll Container */}
          <div className="overflow-x-auto scrollbar-hide horizontal-scroll pb-4">
            <div className="flex gap-8 w-max px-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: 100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative group cursor-pointer scroll-snap-start flex-shrink-0"
                  onMouseEnter={() => handleMouseEnter(project.id)}
                  onMouseLeave={() => handleMouseLeave(project.id)}
                  onClick={() => handleProjectClick(project)}
                  whileHover={{ 
                    y: -6, 
                    scale: 1.03,
                    transition: { duration: 0.3 } 
                  }}
                  whileTap={{ 
                    y: -2, 
                    scale: 1.01,
                    transition: { duration: 0.15 } 
                  }}
                >
                  {/* Project Card */}
                  <div className="relative w-80 h-96 rounded-2xl overflow-hidden border border-border shadow-lg touch-feedback-card">
                    {/* Video Background / Placeholder */}
                    <div className="absolute inset-0 overflow-hidden">
                      {/* Background Video */}
                      {project.videoUrl && !videoError[project.id] && (
                        <video
                          ref={el => videoRefs.current[project.id] = el}
                          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                          style={{
                            opacity: hoveredProject === project.id && videoLoaded[project.id] ? 1 : 0
                          }}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          onLoadedData={() => handleVideoLoad(project.id)}
                          onError={() => handleVideoError(project.id)}
                        >
                          <source src={project.videoUrl} type="video/mp4" />
                        </video>
                      )}

                      {/* Fallback Background */}
                      <div
                        className="absolute inset-0 transition-all duration-500"
                        style={{
                          background: hoveredProject === project.id && videoLoaded[project.id] && !videoError[project.id]
                            ? 'rgba(0,0,0,0.3)' // Video overlay
                            : hoveredProject === project.id 
                            ? project.videoPlaceholder 
                            : 'linear-gradient(135deg, var(--card) 0%, var(--muted) 100%)',
                          opacity: hoveredProject === project.id && videoLoaded[project.id] && !videoError[project.id] ? 0.7 : 1
                        }}
                      >
                        {/* Animated background pattern when no video or not loaded */}
                        {hoveredProject === project.id && (!videoLoaded[project.id] || videoError[project.id]) && (
                          <>
                            <motion.div
                              className="absolute inset-0 opacity-20"
                              initial={{ scale: 1 }}
                              animate={{ 
                                scale: [1, 1.1, 1],
                                rotate: [0, 5, 0]
                              }}
                              transition={{ 
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                              style={{
                                background: `radial-gradient(circle at 50% 50%, ${project.color}40, transparent 70%)`
                              }}
                            />
                            
                            {/* Flowing particles effect */}
                            <motion.div
                              className="absolute inset-0 opacity-30"
                              initial={{ x: '-100%' }}
                              animate={{ x: '100%' }}
                              transition={{ 
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear"
                              }}
                              style={{
                                background: `linear-gradient(90deg, transparent, ${project.color}20, transparent)`
                              }}
                            />
                          </>
                        )}
                      </div>
                      
                      {/* Video Play Indicator */}
                      {hoveredProject === project.id && (
                        <motion.div
                          className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center z-10"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          <Play className="w-6 h-6 text-white ml-0.5" />
                        </motion.div>
                      )}

                      {/* Loading Indicator */}
                      {hoveredProject === project.id && project.videoUrl && !videoLoaded[project.id] && !videoError[project.id] && (
                        <motion.div
                          className="absolute top-4 right-16 w-6 h-6 rounded-full border-2 border-white/30 border-t-white animate-spin z-10"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        />
                      )}
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent">
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        {/* Category Badge */}
                        <motion.div
                          className="inline-block mb-3"
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: index * 0.1 + 0.2 }}
                        >
                          <span 
                            className="px-3 py-1 rounded-full text-xs backdrop-blur-sm border"
                            style={{ 
                              backgroundColor: `${project.color}20`,
                              borderColor: `${project.color}40`,
                              color: project.color
                            }}
                          >
                            {project.category}
                          </span>
                        </motion.div>

                        {/* Project Info */}
                        <div className="flex items-start gap-4 mb-4">
                          <motion.div
                            className="p-3 rounded-xl backdrop-blur-sm touch-feedback-icon"
                            style={{ backgroundColor: `${project.color}20` }}
                            whileHover={{ 
                              y: -2,
                              scale: 1.1, 
                              rotate: 5,
                              transition: { duration: 0.2 }
                            }}
                            whileTap={{ 
                              y: 1,
                              scale: 1.05,
                              rotate: 2,
                              transition: { duration: 0.1 }
                            }}
                          >
                            <div style={{ color: project.color }}>
                              {project.icon}
                            </div>
                          </motion.div>

                          <div className="flex-1">
                            <h3 className="text-white mb-2 text-lg">{project.title}</h3>
                            <p className="text-white/80 text-sm mb-3 line-clamp-3">
                              {project.description}
                            </p>
                          </div>
                        </div>
                        
                        {/* Tech Stack Preview */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.techStack.slice(0, 4).map((tech, techIndex) => (
                            <motion.span
                              key={tech}
                              className="px-2 py-1 bg-white/10 backdrop-blur-sm text-white/90 rounded text-xs touch-feedback-subtle cursor-pointer"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 + techIndex * 0.05 + 0.5 }}
                              whileHover={{ 
                                y: -1,
                                scale: 1.05,
                                backgroundColor: "rgba(255, 255, 255, 0.15)",
                                transition: { duration: 0.2 }
                              }}
                              whileTap={{ 
                                y: 0.5,
                                scale: 1.02,
                                transition: { duration: 0.1 }
                              }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                          {project.techStack.length > 4 && (
                            <span className="px-2 py-1 bg-white/10 backdrop-blur-sm text-white/90 rounded text-xs">
                              +{project.techStack.length - 4}
                            </span>
                          )}
                        </div>

                        {/* Progress Bar */}
                        <motion.div
                          className="w-full h-1 bg-white/20 rounded-full overflow-hidden"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ delay: index * 0.1 + 0.8, duration: 1 }}
                        >
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: project.color }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: hoveredProject === project.id ? 1 : 0.7 }}
                            transition={{ duration: 0.5 }}
                          />
                        </motion.div>

                        {/* Hover Action Indicator */}
                        <motion.div
                          className="absolute -top-16 right-6 text-white/60 text-sm flex items-center gap-2"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ 
                            opacity: hoveredProject === project.id ? 1 : 0,
                            y: hoveredProject === project.id ? 0 : 10
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <Zap className="w-4 h-4" />
                          Click to explore
                        </motion.div>
                      </div>
                    </div>

                    {/* Glow Effect on Hover */}
                    {hoveredProject === project.id && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{ 
                          boxShadow: `0 0 40px ${project.color}60, 0 0 80px ${project.color}30, inset 0 0 40px ${project.color}10`
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll Indicators */}
          <div className="flex justify-center mt-8 gap-2">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="w-2 h-2 rounded-full bg-muted transition-all duration-300"
                style={{
                  backgroundColor: hoveredProject === project.id ? project.color : undefined
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 1 }}
              />
            ))}
          </div>

          {/* Scroll Hint */}
          <motion.div
            className="text-center mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
              <motion.span
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                ←
              </motion.span>
              Scroll horizontally to explore projects
              <motion.span
                animate={{ x: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </p>
          </motion.div>
        </div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            >
              <motion.div
                className="bg-card rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-border shadow-2xl"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", duration: 0.5 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div 
                        className="p-4 rounded-2xl"
                        style={{ backgroundColor: `${selectedProject.color}20` }}
                      >
                        <div style={{ color: selectedProject.color }}>
                          {selectedProject.icon}
                        </div>
                      </div>
                      <div>
                        <span 
                          className="inline-block px-3 py-1 rounded-full text-sm mb-2"
                          style={{ 
                            backgroundColor: `${selectedProject.color}20`,
                            color: selectedProject.color
                          }}
                        >
                          {selectedProject.subtitle}
                        </span>
                        <h2 className="mb-2">{selectedProject.title}</h2>
                        <p className="text-muted-foreground">
                          {selectedProject.description}
                        </p>
                      </div>
                    </div>
                    
                    <button
                      onClick={closeModal}
                      className="w-10 h-10 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Features */}
                    <div>
                      <h3 className="mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" style={{ color: selectedProject.color }} />
                        Key Features
                      </h3>
                      <div className="space-y-3">
                        {selectedProject.features.map((feature, index) => (
                          <motion.div
                            key={index}
                            className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div 
                              className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                              style={{ backgroundColor: selectedProject.color }}
                            />
                            <span className="text-sm">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h3 className="mb-4 flex items-center gap-2">
                        <Code2 className="w-5 h-5" style={{ color: selectedProject.color }} />
                        Technology Stack
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {selectedProject.techStack.map((tech, index) => (
                          <motion.span
                            key={tech}
                            className="px-4 py-2 bg-muted text-muted-foreground rounded-lg border hover:shadow-md transition-all duration-200"
                            style={{ borderColor: `${selectedProject.color}20` }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ 
                              scale: 1.05,
                              backgroundColor: `${selectedProject.color}10`,
                              color: selectedProject.color
                            }}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-4 mt-8">
                        <motion.a
                          href={selectedProject.demoUrl}
                          className="flex-1 py-3 px-6 rounded-xl text-center transition-all duration-300 flex items-center justify-center gap-2"
                          style={{ 
                            backgroundColor: selectedProject.color,
                            color: 'white'
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <ExternalLink className="w-4 h-4" />
                          {selectedProject.category.includes('Software Engineering') || 
                           selectedProject.category.includes('Data Science') ? 'Run Project' : 'Live Demo'}
                        </motion.a>
                        
                        <motion.a
                          href={selectedProject.githubUrl}
                          className="px-6 py-3 border border-border rounded-xl text-muted-foreground hover:text-foreground hover:border-foreground transition-colors flex items-center justify-center gap-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Github className="w-4 h-4" />
                          View Code
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </section>
    </>
  );
}