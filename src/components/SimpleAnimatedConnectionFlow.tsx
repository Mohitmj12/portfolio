import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { 
  Code2, 
  Database, 
  BarChart3, 
  Brain,
  TrendingUp,
  Globe,
  Terminal,
  Network
} from 'lucide-react';
import { DynamicSectionHeader } from './DynamicSectionHeader';

const skills = [
  { name: 'Python', icon: Code2, color: 'text-blue-500' },
  { name: 'JavaScript', icon: Terminal, color: 'text-yellow-500' },
  { name: 'SQL', icon: Database, color: 'text-green-500' },
  { name: 'Data Analysis', icon: BarChart3, color: 'text-purple-500' },
  { name: 'Machine Learning', icon: Brain, color: 'text-red-500' },
  { name: 'Web Development', icon: Globe, color: 'text-cyan-500' },
  { name: 'Business Intelligence', icon: TrendingUp, color: 'text-orange-500' }
];

export const SimpleAnimatedConnectionFlow: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      <DynamicSectionHeader
        icon={Network}
        title="Technical Skills"
        description="Core technologies and methodologies I use to solve problems and build solutions."
        id="skills"
        variant="tech"
      />
      
      <section ref={ref} className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 25
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                  className="group relative bg-card rounded-xl p-6 border border-border hover:border-primary/20 transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 opacity-0 group-hover:opacity-100"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  <div className="relative z-10 text-center">
                    <motion.div
                      className={`mx-auto mb-3 w-12 h-12 rounded-lg bg-muted/50 flex items-center justify-center ${skill.color}`}
                      whileHover={{ rotate: 12 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    
                    <h3 className="font-semibold text-sm">{skill.name}</h3>
                  </div>
                  
                  {/* Connection lines for adjacent skills */}
                  {hoveredIndex === index && index < skills.length - 1 && (
                    <motion.div
                      className="absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary to-transparent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
          
          {/* Simple animated background */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-xl"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-primary/3 rounded-full blur-xl"
              animate={{
                x: [0, -80, 0],
                y: [0, 60, 0],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
};