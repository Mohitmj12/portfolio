import React from 'react';
import { motion } from 'motion/react';
import { User, BookOpen, MapPin, Footprints, Play, Heart } from 'lucide-react';
import { SimpleContentEnhancer } from './SimpleImmersiveText';

export const AboutMeSection: React.FC = () => {
  const aboutPoints = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      text: "I keep reading — from textbooks to tales that leap between realities and timelines.",
      color: "text-blue-500"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      text: "I keep wandering — through streets, thoughts, and worlds where the rules aren't always what they seem.",
      color: "text-green-500"
    },
    {
      icon: <Footprints className="w-5 h-5" />,
      text: "I keep running — sometimes on real roads, sometimes through endless arcs and plot twists.",
      color: "text-orange-500"
    },
    {
      icon: <Play className="w-5 h-5" />,
      text: "I keep exploring — journeys that span both the familiar and the fantastical.",
      color: "text-purple-500"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-green-500 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-3 mb-6">
            <User className="w-8 h-8 text-green-500" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-foreground to-green-500 bg-clip-text text-transparent">
              About Me
            </h2>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <SimpleContentEnhancer className="prose prose-lg max-w-none">
              <p className="text-xl leading-relaxed text-muted-foreground">
                Hi there,
              </p>
              <p className="text-lg leading-relaxed">
                I'm <strong className="font-semibold text-foreground">Mohit Joshi</strong>, and I'm building my path in tech, 
                developing skills that will help me grow and contribute in the real world.
              </p>
            </SimpleContentEnhancer>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex items-center space-x-3 p-4 bg-card rounded-xl border border-border/50 touch-feedback-card"
              whileHover={{ 
                y: -3, 
                scale: 1.02,
                transition: { duration: 0.25 } 
              }}
              whileTap={{ 
                y: 0, 
                scale: 1.01,
                transition: { duration: 0.15 } 
              }}
            >
              <motion.div
                whileHover={{ 
                  y: -2, 
                  scale: 1.1,
                  transition: { duration: 0.2 } 
                }}
                whileTap={{ 
                  y: 1, 
                  scale: 1.05,
                  transition: { duration: 0.1 } 
                }}
              >
                <Heart className="w-6 h-6 text-red-500 touch-feedback-icon" />
              </motion.div>
              <SimpleContentEnhancer>
                <p className="text-muted-foreground italic">
                  Through it all, I try to stay grounded while moving forward.
                </p>
              </SimpleContentEnhancer>
            </motion.div>
          </motion.div>

          {/* About points */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {aboutPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
                className="group p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/30 touch-feedback-card"
                whileHover={{ 
                  y: -4, 
                  scale: 1.01,
                  transition: { duration: 0.25 } 
                }}
                whileTap={{ 
                  y: -1, 
                  scale: 1.005,
                  transition: { duration: 0.15 } 
                }}
              >
                <div className="flex items-start space-x-4">
                  <motion.div 
                    className={`${point.color} touch-feedback-icon`}
                    whileHover={{ 
                      y: -2, 
                      scale: 1.1,
                      transition: { duration: 0.2 } 
                    }}
                    whileTap={{ 
                      y: 1, 
                      scale: 1.05,
                      transition: { duration: 0.1 } 
                    }}
                  >
                    {point.icon}
                  </motion.div>
                  <SimpleContentEnhancer>
                    <p className="text-muted-foreground leading-relaxed transition-colors duration-300">
                      {point.text}
                    </p>
                  </SimpleContentEnhancer>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};