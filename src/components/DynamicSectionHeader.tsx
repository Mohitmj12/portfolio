import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface DynamicSectionHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  description?: string;
  id?: string;
  variant?: 'default' | 'tech' | 'projects' | 'coding' | 'certifications' | 'education' | 'anime';
  className?: string;
}

export const DynamicSectionHeader: React.FC<DynamicSectionHeaderProps> = ({
  icon: Icon,
  title,
  subtitle,
  description,
  id,
  variant = 'default',
  className = ''
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse tracking for interactive effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });
  
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Variant-specific styling
  const variantStyles = {
    default: {
      gradient: 'from-foreground to-green-500',
      iconColor: 'text-green-500',
      bgDecoration: 'bg-green-500',
      glowColor: 'shadow-green-500/10'
    },
    tech: {
      gradient: 'from-blue-500 to-cyan-400',
      iconColor: 'text-blue-500',
      bgDecoration: 'bg-blue-500',
      glowColor: 'shadow-blue-500/10'
    },
    projects: {
      gradient: 'from-purple-500 to-pink-400',
      iconColor: 'text-purple-500',
      bgDecoration: 'bg-purple-500',
      glowColor: 'shadow-purple-500/10'
    },
    coding: {
      gradient: 'from-orange-500 to-red-400',
      iconColor: 'text-orange-500',
      bgDecoration: 'bg-orange-500',
      glowColor: 'shadow-orange-500/10'
    },
    certifications: {
      gradient: 'from-emerald-500 to-teal-400',
      iconColor: 'text-emerald-500',
      bgDecoration: 'bg-emerald-500',
      glowColor: 'shadow-emerald-500/10'
    },
    education: {
      gradient: 'from-indigo-500 to-blue-400',
      iconColor: 'text-indigo-500',
      bgDecoration: 'bg-indigo-500',
      glowColor: 'shadow-indigo-500/10'
    },
    anime: {
      gradient: 'from-pink-500 to-rose-400',
      iconColor: 'text-pink-500',
      bgDecoration: 'bg-pink-500',
      glowColor: 'shadow-pink-500/10'
    }
  };

  const currentStyle = variantStyles[variant];

  return (
    <motion.div
      ref={containerRef}
      id={id}
      className={`relative py-20 px-4 overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
      }}
    >
      {/* Background decoration with variant-specific colors */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          className={`absolute top-20 left-20 w-32 h-32 ${currentStyle.bgDecoration} rounded-full blur-3xl`}
          animate={{
            scale: isHovered ? 1.2 : 1,
            opacity: isHovered ? 0.1 : 0.05,
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.div 
          className={`absolute bottom-20 right-20 w-40 h-40 ${currentStyle.bgDecoration} rounded-full blur-3xl`}
          animate={{
            scale: isHovered ? 1.3 : 1,
            opacity: isHovered ? 0.08 : 0.05,
          }}
          transition={{ duration: 0.4, delay: 0.1 }}
        />
        <motion.div 
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 ${currentStyle.bgDecoration} rounded-full blur-3xl`}
          animate={{
            scale: isHovered ? 1.1 : 1,
            opacity: isHovered ? 0.06 : 0.03,
          }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
      </div>

      {/* Floating particles */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-2 h-2 ${currentStyle.bgDecoration} rounded-full opacity-20`}
              initial={{ 
                x: Math.random() * 100 + '%', 
                y: Math.random() * 100 + '%',
                scale: 0 
              }}
              animate={{ 
                scale: [0, 1, 0],
                y: '-100px',
                opacity: [0, 0.3, 0]
              }}
              transition={{
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeOut'
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Icon with dynamic effects */}
          <motion.div
            className="inline-flex items-center justify-center mb-6"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className={`relative p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/30 ${currentStyle.glowColor} hover:shadow-lg transition-all duration-300`}
              animate={{
                boxShadow: isHovered 
                  ? `0 20px 40px ${currentStyle.glowColor.replace('shadow-', 'rgba(').replace('/10', ', 0.1)')}` 
                  : '0 4px 8px rgba(0,0,0,0.05)'
              }}
            >
              <motion.div
                animate={{
                  rotate: isHovered ? 360 : 0,
                }}
                transition={{
                  duration: 2,
                  ease: 'easeInOut',
                }}
              >
                <Icon className={`w-8 h-8 ${currentStyle.iconColor}`} />
              </motion.div>
              
              {/* Glowing ring effect */}
              <motion.div
                className={`absolute inset-0 rounded-2xl border-2 border-transparent ${currentStyle.iconColor} opacity-0`}
                animate={{
                  scale: isHovered ? [1, 1.2, 1] : 1,
                  opacity: isHovered ? [0, 0.3, 0] : 0,
                }}
                transition={{
                  duration: 2,
                  repeat: isHovered ? Infinity : 0,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          </motion.div>

          {/* Title with gradient */}
          <motion.h2
            className={`text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r ${currentStyle.gradient} bg-clip-text text-transparent mb-4`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {title}
          </motion.h2>

          {/* Subtitle */}
          {subtitle && (
            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {subtitle}
            </motion.p>
          )}

          {/* Description */}
          {description && (
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {description}
            </motion.p>
          )}

          {/* Bottom decoration line with variant color */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <div className={`w-24 h-1 bg-gradient-to-r from-transparent via-current to-transparent rounded-full ${currentStyle.iconColor}`}></div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};