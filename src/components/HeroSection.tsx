import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Sparkles, Code2, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../content-config';
import mohitPhoto from 'figma:asset/f54ae069a0d62989cd2d29b1388436e9f27c9065.png';

interface HeroSectionProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onModalStateChange }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showContactModal, setShowContactModal] = useState(false);

  // Social links configuration
  const socialLinks = [
    { 
      name: 'GitHub', 
      icon: Github, 
      href: personalInfo.github || 'https://github.com/mohitjoshi155',
      color: 'hover:text-gray-900 dark:hover:text-white' 
    },
    { 
      name: 'LinkedIn', 
      icon: Linkedin, 
      href: personalInfo.linkedin || 'https://linkedin.com/in/mohitjoshi155',
      color: 'hover:text-blue-600' 
    },
    { 
      name: 'Email', 
      icon: Mail, 
      href: `mailto:${personalInfo.email || 'mohitjoshi155@gmail.com'}`,
      color: 'hover:text-green-600' 
    }
  ];

  // Notify parent component about modal state changes
  useEffect(() => {
    if (onModalStateChange) {
      onModalStateChange(showContactModal);
    }
    
    // Prevent body scroll when modal is open
    if (showContactModal) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [showContactModal, onModalStateChange]);

  // Rotating words effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % personalInfo.rotatingWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showContactModal) {
        setShowContactModal(false);
      }
    };

    if (showContactModal) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [showContactModal]);

  const scrollToTerminal = () => {
    const element = document.getElementById('terminal');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-blue-950/20 dark:via-gray-900 dark:to-green-950/20" />
        <motion.div
          className="absolute inset-0 opacity-25"
          animate={{
            background: [
              'radial-gradient(circle at 30% 20%, rgba(34, 197, 94, 0.15) 0%, transparent 60%)',
              'radial-gradient(circle at 70% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 60%)',
              'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 60%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
        />
        {/* Additional subtle background layer for avatar area */}
        <div 
          className="absolute top-32 sm:top-40 left-1/2 transform -translate-x-1/2 w-80 h-80 sm:w-96 sm:h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.3) 0%, rgba(34, 197, 94, 0.1) 40%, transparent 80%)',
            filter: 'blur(40px)'
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="text-center z-10 w-full max-w-5xl mx-auto px-6 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12"
        >
          {/* Clean Simple Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              duration: 1.5, 
              type: "spring", 
              damping: 12,
              stiffness: 80 
            }}
            className="mb-10 sm:mb-16 md:mb-20 flex justify-center relative z-30"
          >
            <div className="relative">              
              {/* Simple clean frame - no borders, just the image */}
              <motion.div
                whileHover={{ 
                  scale: 1.02,
                  y: -2,
                  transition: { duration: 0.3 }
                }}
                className="relative w-48 h-56 sm:w-56 sm:h-64 rounded-2xl overflow-hidden"
                style={{
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)'
                }}
              >
                {/* Your anime-style photo */}
                <img
                  src={mohitPhoto}
                  alt="Mohit Joshi - Data Analyst & Developer"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Name Display */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-4 sm:mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          >
            <span className="bg-gradient-to-r from-gray-900 via-green-700 to-gray-900 dark:from-white dark:via-green-400 dark:to-white bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </motion.h1>
          
          {/* Tagline with Rotating Words */}
          <div className="text-lg sm:text-xl md:text-3xl text-muted-foreground mb-6 sm:mb-8">
            {personalInfo.tagline}
            <br />
            <span className="text-primary">Specializing in </span>
            <div className="inline-block min-w-[200px] text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentWordIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-primary font-semibold"
                >
                  {personalInfo.rotatingWords[currentWordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 sm:mb-16"
        >
          <Button
            onClick={() => setShowContactModal(true)}
            size="lg"
            className="rounded-full px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg group w-full sm:w-auto relative overflow-hidden touch-feedback-card"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            <Sparkles className="mr-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:rotate-12 transition-transform duration-300" />
            Start Collaboration
          </Button>
          
          <Button
            onClick={scrollToTerminal}
            variant="outline"
            size="lg"
            className="rounded-full px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg group w-full sm:w-auto relative overflow-hidden touch-feedback-card"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
            <Code2 className="mr-2 h-4 sm:h-5 w-4 sm:w-5 group-hover:scale-110 transition-transform duration-300" />
            Watch Me Code
          </Button>
        </motion.div>

        {/* Dynamic iOS-Style Contact Modal */}
        <AnimatePresence>
          {showContactModal && (
            <>
              {/* Full-screen backdrop with modal container */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 flex items-center justify-center p-4"
                style={{
                  background: 'radial-gradient(circle at center, rgba(34, 197, 94, 0.1) 0%, rgba(0, 0, 0, 0.6) 100%)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  zIndex: 10000
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowContactModal(false);
                }}
              >
                {/* Modal content - Prevent click propagation */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 50 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="w-full max-w-md"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Glass background with perfect theme colors */}
                  <div 
                    className="relative rounded-3xl shadow-2xl border border-white/20 max-h-[90vh] overflow-y-auto"
                    style={{
                      background: 'linear-gradient(135deg, rgba(248, 255, 254, 0.95) 0%, rgba(240, 253, 244, 0.95) 50%, rgba(220, 252, 231, 0.95) 100%)',
                      backdropFilter: 'blur(40px)',
                      WebkitBackdropFilter: 'blur(40px)',
                      boxShadow: '0 32px 64px rgba(34, 197, 94, 0.1), 0 16px 32px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                    }}
                  >
                    <div className="p-6 sm:p-8">
                      {/* Animated background orbs */}
                      <div className="absolute inset-0 overflow-hidden rounded-3xl">
                        <motion.div
                          animate={{
                            x: [0, 100, 0],
                            y: [0, -50, 0],
                            scale: [1, 1.2, 1],
                          }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-green-400/20 to-emerald-500/20 rounded-full blur-xl"
                        />
                        <motion.div
                          animate={{
                            x: [0, -80, 0],
                            y: [0, 60, 0],
                            scale: [1, 0.8, 1],
                          }}
                          transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                          }}
                          className="absolute -bottom-10 -left-10 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-cyan-500/20 rounded-full blur-xl"
                        />
                      </div>

                      {/* Header with animated sparkles */}
                      <div className="text-center mb-8 relative z-10">
                        <motion.div className="relative w-20 h-20 mx-auto mb-4">
                          {/* Rotating ring */}
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 rounded-full"
                            style={{
                              background: 'conic-gradient(from 0deg, #22c55e, #10b981, #059669, #047857, #22c55e)',
                            }}
                          />
                          {/* Inner circle */}
                          <div 
                            className="absolute inset-2 rounded-full flex items-center justify-center"
                            style={{
                              background: 'linear-gradient(135deg, rgba(248, 255, 254, 0.9) 0%, rgba(240, 253, 244, 0.9) 100%)',
                              backdropFilter: 'blur(10px)'
                            }}
                          >
                            <motion.div
                              animate={{
                                rotate: [0, 15, -15, 0],
                                scale: [1, 1.1, 1]
                              }}
                              transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              <Sparkles className="h-8 w-8 text-green-600" />
                            </motion.div>
                          </div>
                        </motion.div>
                        
                        <motion.h3 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-900 via-green-800 to-gray-900 bg-clip-text text-transparent"
                        >
                          Let's Start Collaborating!
                        </motion.h3>
                        <motion.p 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="text-gray-600"
                        >
                          Choose your preferred way to connect
                        </motion.p>
                      </div>
                      
                      {/* Dynamic floating social links */}
                      <div className="space-y-4 relative z-10">
                        {socialLinks.map((link, index) => (
                          <motion.a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, x: -50, rotateY: -15 }}
                            animate={{ opacity: 1, x: 0, rotateY: 0 }}
                            transition={{ 
                              delay: 0.4 + index * 0.1,
                              type: "spring",
                              damping: 20,
                              stiffness: 300
                            }}
                            whileHover={{
                              scale: 1.05,
                              x: 10,
                              rotateY: 5,
                              z: 20,
                              transition: {
                                type: "spring",
                                damping: 15,
                                stiffness: 400
                              }
                            }}
                            whileTap={{
                              scale: 0.98,
                              x: 5
                            }}
                            className="group relative block"
                            onClick={() => setShowContactModal(false)}
                            style={{
                              transformStyle: 'preserve-3d',
                              perspective: '1000px'
                            }}
                          >
                            {/* Hover glow effect */}
                            <motion.div
                              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                              style={{
                                background: `linear-gradient(135deg, ${
                                  link.name === 'GitHub' ? 'rgba(75, 85, 99, 0.1)' :
                                  link.name === 'LinkedIn' ? 'rgba(37, 99, 235, 0.1)' :
                                  'rgba(34, 197, 94, 0.1)'
                                } 0%, rgba(255, 255, 255, 0.05) 100%)`,
                                filter: 'blur(8px)',
                                transform: 'scale(1.1)'
                              }}
                            />
                            
                            {/* Main link container */}
                            <div 
                              className="relative p-5 rounded-2xl border transition-all duration-300 group-hover:border-green-300/50"
                              style={{
                                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(248, 255, 254, 0.6) 50%, rgba(240, 253, 244, 0.8) 100%)',
                                backdropFilter: 'blur(10px)',
                                borderColor: 'rgba(34, 197, 94, 0.2)',
                                boxShadow: '0 8px 32px rgba(34, 197, 94, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
                              }}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                  {/* Animated icon */}
                                  <motion.div
                                    className="relative"
                                    whileHover={{
                                      rotate: [0, -10, 10, 0],
                                      scale: 1.2
                                    }}
                                    transition={{
                                      duration: 0.6,
                                      ease: "easeInOut"
                                    }}
                                  >
                                    {/* Icon glow */}
                                    <motion.div
                                      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
                                      style={{
                                        background: `radial-gradient(circle, ${
                                          link.name === 'GitHub' ? 'rgba(75, 85, 99, 0.3)' :
                                          link.name === 'LinkedIn' ? 'rgba(37, 99, 235, 0.3)' :
                                          'rgba(34, 197, 94, 0.3)'
                                        } 0%, transparent 70%)`,
                                        filter: 'blur(4px)',
                                        transform: 'scale(1.5)'
                                      }}
                                      animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.3, 0.6, 0.3]
                                      }}
                                      transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                      }}
                                    />
                                    <link.icon 
                                      className={`h-6 w-6 relative z-10 ${
                                        link.name === 'GitHub' ? 'text-gray-700' :
                                        link.name === 'LinkedIn' ? 'text-blue-600' :
                                        'text-green-600'
                                      }`} 
                                    />
                                  </motion.div>
                                  
                                  {/* Text with gradient */}
                                  <motion.span 
                                    className="font-semibold bg-gradient-to-r from-gray-800 to-green-700 bg-clip-text text-transparent"
                                    whileHover={{ x: 5 }}
                                    transition={{
                                      type: "spring",
                                      damping: 20,
                                      stiffness: 300
                                    }}
                                  >
                                    {link.name}
                                  </motion.span>
                                </div>
                                
                                {/* Floating arrow */}
                                <motion.div
                                  whileHover={{
                                    x: 8,
                                    rotate: -45,
                                    scale: 1.2
                                  }}
                                  transition={{
                                    type: "spring",
                                    damping: 15,
                                    stiffness: 400
                                  }}
                                >
                                  <ExternalLink className="h-5 w-5 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </motion.div>
                              </div>
                              
                              {/* Floating particles on hover */}
                              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                                {[...Array(3)].map((_, i) => (
                                  <motion.div
                                    key={i}
                                    className="absolute w-1 h-1 bg-green-400 rounded-full opacity-0 group-hover:opacity-100"
                                    style={{
                                      left: `${20 + i * 30}%`,
                                      top: `${30 + i * 20}%`,
                                    }}
                                    animate={{
                                      y: [-10, -30, -10],
                                      x: [0, 10, 0],
                                      opacity: [0, 1, 0],
                                      scale: [0, 1, 0]
                                    }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                      delay: i * 0.3,
                                      ease: "easeInOut"
                                    }}
                                  />
                                ))}
                              </div>
                            </div>
                          </motion.a>
                        ))}
                      </div>
                      
                      {/* Enhanced close button */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="mt-8 relative z-10"
                      >
                        <Button
                          onClick={() => setShowContactModal(false)}
                          className="w-full relative overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white border-0 rounded-xl py-4 transition-all duration-300 touch-feedback-card"
                          style={{
                            boxShadow: '0 8px 32px rgba(34, 197, 94, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                          }}
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                            animate={{
                              x: ['-100%', '200%']
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                          <span className="relative z-10">Close</span>
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="animate-bounce"
        >
          <ArrowDown className="h-6 w-6 mx-auto text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  );
};