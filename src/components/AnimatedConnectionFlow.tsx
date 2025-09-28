import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useAnimation } from 'motion/react';
import { 
  Code2, 
  Database, 
  BarChart3, 
  Brain,
  TrendingUp,
  Zap,
  GitBranch,
  Globe,
  FileSpreadsheet,
  PieChart,
  Terminal,
  Server,
  Smartphone,
  Monitor,
  Coffee,
  Layers,
  Palette,
  Cloud,
  Network
} from 'lucide-react';
import { DynamicSectionHeader } from './DynamicSectionHeader';

interface ConnectionNode {
  id: string;
  name: string;
  icon: React.ReactNode;
  position: { x: number; y: number };
  color: string;
  gradient: string;
  isHighlighted?: boolean;
  category: 'language' | 'web' | 'data' | 'tool';
}

interface Connection {
  from: string;
  to: string;
  path: string;
  color: string;
}

// Comprehensive ecosystem with programming languages and web technologies
const connectionNodes: ConnectionNode[] = [
  // Programming Languages
  {
    id: 'python',
    name: 'Python',
    icon: <Code2 className="w-5 h-5" />,
    position: { x: 8, y: 50 },
    color: '#3776ab',
    gradient: 'from-blue-500 to-blue-600',
    isHighlighted: true,
    category: 'language'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: <Coffee className="w-5 h-5" />,
    position: { x: 25, y: 20 },
    color: '#f7df1e',
    gradient: 'from-yellow-500 to-yellow-600',
    isHighlighted: true,
    category: 'language'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    icon: <Code2 className="w-5 h-5" />,
    position: { x: 45, y: 15 },
    color: '#3178c6',
    gradient: 'from-blue-600 to-blue-700',
    category: 'language'
  },
  {
    id: 'java',
    name: 'Java',
    icon: <Coffee className="w-5 h-5" />,
    position: { x: 15, y: 75 },
    color: '#ed8b00',
    gradient: 'from-orange-600 to-orange-700',
    category: 'language'
  },
  {
    id: 'cpp',
    name: 'C++',
    icon: <Terminal className="w-5 h-5" />,
    position: { x: 75, y: 15 },
    color: '#00599c',
    gradient: 'from-blue-700 to-blue-800',
    category: 'language'
  },
  {
    id: 'r',
    name: 'R',
    icon: <TrendingUp className="w-5 h-5" />,
    position: { x: 85, y: 65 },
    color: '#276dc3',
    gradient: 'from-blue-600 to-blue-700',
    category: 'language'
  },

  // Web Technologies
  {
    id: 'react',
    name: 'React',
    icon: <Globe className="w-5 h-5" />,
    position: { x: 65, y: 35 },
    color: '#61dafb',
    gradient: 'from-sky-500 to-sky-600',
    isHighlighted: true,
    category: 'web'
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    icon: <Server className="w-5 h-5" />,
    position: { x: 50, y: 55 },
    color: '#68a063',
    gradient: 'from-green-600 to-green-700',
    category: 'web'
  },
  {
    id: 'html-css',
    name: 'HTML/CSS',
    icon: <Palette className="w-5 h-5" />,
    position: { x: 35, y: 35 },
    color: '#e34c26',
    gradient: 'from-red-500 to-red-600',
    category: 'web'
  },
  {
    id: 'tailwind',
    name: 'Tailwind',
    icon: <Layers className="w-5 h-5" />,
    position: { x: 80, y: 40 },
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-cyan-600',
    category: 'web'
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    icon: <Database className="w-5 h-5" />,
    position: { x: 65, y: 75 },
    color: '#47a248',
    gradient: 'from-green-600 to-green-700',
    category: 'web'
  },
  {
    id: 'express',
    name: 'Express',
    icon: <Server className="w-5 h-5" />,
    position: { x: 30, y: 65 },
    color: '#000000',
    gradient: 'from-gray-700 to-gray-800',
    category: 'web'
  },
  {
    id: 'flask',
    name: 'Flask',
    icon: <Cloud className="w-5 h-5" />,
    position: { x: 20, y: 45 },
    color: '#000000',
    gradient: 'from-gray-600 to-gray-700',
    category: 'web'
  },

  // Data & Analytics
  {
    id: 'sql',
    name: 'SQL',
    icon: <Database className="w-5 h-5" />,
    position: { x: 45, y: 40 },
    color: '#00758f',
    gradient: 'from-cyan-600 to-cyan-700',
    category: 'data'
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    icon: <BarChart3 className="w-5 h-5" />,
    position: { x: 60, y: 60 },
    color: '#f2c811',
    gradient: 'from-yellow-500 to-yellow-600',
    isHighlighted: true,
    category: 'data'
  },
  {
    id: 'tableau',
    name: 'Tableau',
    icon: <PieChart className="w-5 h-5" />,
    position: { x: 85, y: 80 },
    color: '#e97627',
    gradient: 'from-orange-500 to-orange-600',
    category: 'data'
  },
  {
    id: 'excel',
    name: 'Excel',
    icon: <FileSpreadsheet className="w-5 h-5" />,
    position: { x: 90, y: 50 },
    color: '#217346',
    gradient: 'from-green-600 to-green-700',
    category: 'data'
  },
  {
    id: 'machine-learning',
    name: 'ML/AI',
    icon: <Brain className="w-5 h-5" />,
    position: { x: 40, y: 80 },
    color: '#ff6b6b',
    gradient: 'from-red-500 to-red-600',
    isHighlighted: true,
    category: 'data'
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    icon: <GitBranch className="w-5 h-5" />,
    position: { x: 10, y: 25 },
    color: '#f05032',
    gradient: 'from-red-600 to-red-700',
    category: 'tool'
  }
];

// Enhanced connection paths showing technology relationships
const connections: Connection[] = [
  // Programming Languages to Frameworks/Tools
  {
    from: 'python',
    to: 'flask',
    path: 'M 8 50 Q 14 47 20 45',
    color: '#22c55e'
  },
  {
    from: 'python',
    to: 'machine-learning',
    path: 'M 8 50 Q 24 65 40 80',
    color: '#22c55e'
  },
  {
    from: 'javascript',
    to: 'react',
    path: 'M 25 20 Q 45 27 65 35',
    color: '#3b82f6'
  },
  {
    from: 'javascript',
    to: 'nodejs',
    path: 'M 25 20 Q 37 37 50 55',
    color: '#3b82f6'
  },
  {
    from: 'typescript',
    to: 'react',
    path: 'M 45 15 Q 55 25 65 35',
    color: '#8b5cf6'
  },

  // Web Technology Stack
  {
    from: 'react',
    to: 'tailwind',
    path: 'M 65 35 Q 72 37 80 40',
    color: '#06b6d4'
  },
  {
    from: 'nodejs',
    to: 'express',
    path: 'M 50 55 Q 40 60 30 65',
    color: '#22c55e'
  },
  {
    from: 'nodejs',
    to: 'mongodb',
    path: 'M 50 55 Q 57 65 65 75',
    color: '#22c55e'
  },
  {
    from: 'html-css',
    to: 'react',
    path: 'M 35 35 Q 50 35 65 35',
    color: '#f59e0b'
  },

  // Data Pipeline
  {
    from: 'python',
    to: 'sql',
    path: 'M 8 50 Q 26 45 45 40',
    color: '#8b5cf6'
  },
  {
    from: 'sql',
    to: 'powerbi',
    path: 'M 45 40 Q 52 50 60 60',
    color: '#f59e0b'
  },
  {
    from: 'powerbi',
    to: 'tableau',
    path: 'M 60 60 Q 72 70 85 80',
    color: '#ef4444'
  },
  {
    from: 'sql',
    to: 'excel',
    path: 'M 45 40 Q 67 45 90 50',
    color: '#10b981'
  },
  {
    from: 'r',
    to: 'tableau',
    path: 'M 85 65 Q 85 72 85 80',
    color: '#6366f1'
  },

  // Development Tools
  {
    from: 'git',
    to: 'javascript',
    path: 'M 10 25 Q 17 22 25 20',
    color: '#f97316'
  }
];

export function AnimatedConnectionFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [animationComplete, setAnimationComplete] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1 });
      setTimeout(() => setAnimationComplete(true), 2000);
    }
  }, [isInView, controls]);

  const getConnectedNodes = (nodeId: string) => {
    const connected = new Set<string>();
    connections.forEach(conn => {
      if (conn.from === nodeId) connected.add(conn.to);
      if (conn.to === nodeId) connected.add(conn.from);
    });
    return connected;
  };

  return (
    <>
      <DynamicSectionHeader
        icon={Network}
        title="Technical Ecosystem"
        description="An interconnected ecosystem of programming languages, frameworks, and tools that I use to build modern applications. Each technology serves a specific purpose and connects with others to create comprehensive solutions for web development, data analysis, and software engineering."
        id="skills"
        variant="tech"
      />
      
      <section ref={ref} className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-6">

        {/* Connection Network */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-96 md:h-[500px]">
            {/* SVG for connection lines */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none" 
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                </linearGradient>
                
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Connection paths */}
              {connections.map((connection, index) => {
                const isConnectedToHovered = hoveredNode && 
                  (connection.from === hoveredNode || connection.to === hoveredNode);
                
                return (
                  <motion.path
                    key={`${connection.from}-${connection.to}`}
                    d={connection.path}
                    stroke="url(#connectionGradient)"
                    strokeWidth={isConnectedToHovered ? "0.8" : "0.4"}
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={isInView ? { 
                      pathLength: 1, 
                      opacity: isConnectedToHovered ? 1 : 0.6 
                    } : { pathLength: 0, opacity: 0 }}
                    transition={{ 
                      duration: 2, 
                      delay: index * 0.2,
                      opacity: { duration: 0.3 }
                    }}
                    filter={isConnectedToHovered ? "url(#glow)" : undefined}
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Animated particles */}
              {animationComplete && connections.map((connection, index) => (
                <motion.circle
                  key={`particle-${index}`}
                  r="0.5"
                  fill="#22c55e"
                  opacity="0.8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 2 + index * 0.3 }}
                >
                  <animateMotion
                    dur="4s"
                    repeatCount="indefinite"
                    begin={`${2 + index * 0.3}s`}
                  >
                    <mpath href={`#path-${index}`} />
                  </animateMotion>
                </motion.circle>
              ))}

              {/* Hidden paths for particle animation */}
              {connections.map((connection, index) => (
                <path
                  key={`hidden-${index}`}
                  id={`path-${index}`}
                  d={connection.path}
                  fill="none"
                  opacity="0"
                />
              ))}
            </svg>

            {/* Nodes */}
            {connectionNodes.map((node, index) => {
              const connectedNodes = getConnectedNodes(node.id);
              const isConnected = hoveredNode && connectedNodes.has(hoveredNode);
              const isHovered = hoveredNode === node.id;

              return (
                <motion.div
                  key={node.id}
                  className="absolute cursor-pointer group touch-feedback-icon"
                  style={{
                    left: `${node.position.x}%`,
                    top: `${node.position.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 200
                  }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  whileHover={{ 
                    scale: 1.15,
                    y: -8,
                    transition: { duration: 0.25 }
                  }}
                  whileTap={{ 
                    scale: 1.05,
                    y: -2,
                    transition: { duration: 0.15 }
                  }}
                >
                  {/* Node background with glow */}
                  <div className={`relative ${node.isHighlighted ? 'z-10' : 'z-5'}`}>
                    <motion.div
                      className={`
                        w-16 h-16 md:w-20 md:h-20 rounded-2xl 
                        ${node.isHighlighted ? 'bg-card shadow-xl border-2' : 'bg-muted shadow-lg border'}
                        flex items-center justify-center touch-feedback-card
                        ${isHovered || isConnected ? 'ring-4 ring-opacity-50' : ''}
                      `}
                      style={{
                        borderColor: node.isHighlighted ? node.color + '40' : undefined,
                        ringColor: isHovered || isConnected ? node.color : 'transparent'
                      }}
                      animate={{
                        backgroundColor: isHovered ? node.color : undefined,
                        color: isHovered ? 'white' : undefined
                      }}
                      transition={{ duration: 0.3 }}
                      whileHover={{
                        y: -3,
                        scale: 1.1,
                        boxShadow: "0 10px 25px -3px rgba(0, 0, 0, 0.15)",
                        transition: { duration: 0.25 }
                      }}
                      whileTap={{
                        y: 0,
                        scale: 1.05,
                        transition: { duration: 0.15 }
                      }}
                    >
                      <motion.div
                        animate={{
                          color: isHovered ? 'white' : node.color,
                          rotate: isHovered ? [0, -10, 10, 0] : 0
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {node.icon}
                      </motion.div>
                    </motion.div>

                    {/* Node label */}
                    <motion.div
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      <span 
                        className={`text-xs px-2 py-1 rounded-md transition-all duration-300 whitespace-nowrap
                          ${isHovered || isConnected 
                            ? 'bg-card text-foreground shadow-lg' 
                            : 'text-muted-foreground'
                          }`}
                        style={{
                          backgroundColor: isHovered || isConnected ? node.color + '20' : undefined,
                          color: isHovered || isConnected ? node.color : undefined
                        }}
                      >
                        {node.name}
                      </span>
                    </motion.div>

                    {/* Glow effect for highlighted nodes */}
                    {node.isHighlighted && (isHovered || isConnected) && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl opacity-30 blur-xl"
                        style={{ backgroundColor: node.color }}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.4, opacity: 0.3 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Connection Flow Description */}
        <motion.div
          className="mt-16 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mx-auto mb-3">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-sm mb-2">Programming Languages</h4>
              <p className="text-xs text-muted-foreground">Python, JavaScript, TypeScript, Java, C++, R</p>
            </div>
            
            <div className="p-4 rounded-xl bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 flex items-center justify-center mx-auto mb-3">
                <Globe className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-sm mb-2">Web Technologies</h4>
              <p className="text-xs text-muted-foreground">React, Node.js, Express, MongoDB, HTML/CSS</p>
            </div>
            
            <div className="p-4 rounded-xl bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-yellow-500 to-yellow-600 flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-sm mb-2">Data & Analytics</h4>
              <p className="text-xs text-muted-foreground">SQL, Power BI, Tableau, Excel, ML/AI</p>
            </div>
            
            <div className="p-4 rounded-xl bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center mx-auto mb-3">
                <GitBranch className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-sm mb-2">Development Tools</h4>
              <p className="text-xs text-muted-foreground">Git, Flask, Tailwind CSS</p>
            </div>
          </div>
        </motion.div>

        {/* Interactive hint */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <Zap className="w-4 h-4" />
            Hover over any skill to see connections
          </p>
        </motion.div>
        </div>
      </section>
    </>
  );
}