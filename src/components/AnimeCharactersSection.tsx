import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { DynamicSectionHeader } from './DynamicSectionHeader';
import { SimpleContentEnhancer, SimpleFloatingText, SimpleDescription, SimpleHighlight } from './SimpleImmersiveText';
import { Heart } from 'lucide-react';

interface AnimeCharacter {
  id: string;
  name: string;
  emoji: string;
  x: number;
  y: number;
  size: number;
  animationDelay: number;
  floatDirection: 'up' | 'down' | 'left' | 'right';
  rotationDirection: 'clockwise' | 'counterclockwise';
}

const animeCharacters: AnimeCharacter[] = [
  {
    id: 'luffy',
    name: 'Adventure Spirit',
    emoji: '🏴‍☠️',
    x: 15,
    y: 20,
    size: 3,
    animationDelay: 0,
    floatDirection: 'up',
    rotationDirection: 'clockwise'
  },
  {
    id: 'naruto',
    name: 'Never Give Up',
    emoji: '🍃',
    x: 85,
    y: 15,
    size: 2.5,
    animationDelay: 1,
    floatDirection: 'down',
    rotationDirection: 'counterclockwise'
  },
  {
    id: 'goku',
    name: 'Power Within',
    emoji: '⚡',
    x: 70,
    y: 70,
    size: 3.5,
    animationDelay: 2,
    floatDirection: 'left',
    rotationDirection: 'clockwise'
  },
  {
    id: 'deku',
    name: 'Hero Heart',
    emoji: '💚',
    x: 20,
    y: 75,
    size: 2.8,
    animationDelay: 0.5,
    floatDirection: 'right',
    rotationDirection: 'counterclockwise'
  },
  {
    id: 'tanjiro',
    name: 'Kindness',
    emoji: '🌊',
    x: 50,
    y: 40,
    size: 2.2,
    animationDelay: 1.5,
    floatDirection: 'up',
    rotationDirection: 'clockwise'
  },
  {
    id: 'senku',
    name: 'Science Mind',
    emoji: '🧪',
    x: 90,
    y: 85,
    size: 2,
    animationDelay: 3,
    floatDirection: 'down',
    rotationDirection: 'counterclockwise'
  }
];

const getFloatAnimation = (direction: string, distance: number = 30) => {
  switch (direction) {
    case 'up':
      return { y: [-distance, distance, -distance] };
    case 'down':
      return { y: [distance, -distance, distance] };
    case 'left':
      return { x: [-distance, distance, -distance] };
    case 'right':
      return { x: [distance, -distance, distance] };
    default:
      return { y: [-distance, distance, -distance] };
  }
};

const getRotationAnimation = (direction: string) => {
  return direction === 'clockwise' ? [0, 360] : [0, -360];
};

interface FloatingCharacterProps {
  character: AnimeCharacter;
  isVisible: boolean;
}

const FloatingCharacter: React.FC<FloatingCharacterProps> = ({ character, isVisible }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      className="absolute cursor-pointer select-none"
      style={{
        left: `${character.x}%`,
        top: `${character.y}%`,
        fontSize: `${character.size}rem`
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        scale: isVisible ? 1 : 0,
        ...getFloatAnimation(character.floatDirection, 20)
      }}
      transition={{
        opacity: { duration: 0.6, delay: character.animationDelay },
        scale: { duration: 0.6, delay: character.animationDelay },
        x: { 
          duration: 4 + Math.random() * 2, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: character.animationDelay
        },
        y: { 
          duration: 4 + Math.random() * 2, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: character.animationDelay
        }
      }}
      whileHover={{ 
        scale: 1.5, 
        rotate: 360,
        transition: { duration: 0.3 }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Character emoji */}
      <motion.div
        animate={{ 
          rotate: getRotationAnimation(character.rotationDirection)
        }}
        transition={{ 
          duration: 8 + Math.random() * 4, 
          repeat: Infinity, 
          ease: "linear",
          delay: character.animationDelay
        }}
        className="relative"
      >
        {character.emoji}
        
        {/* Glow effect on hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 rounded-full bg-green-400 blur-lg opacity-30"
            initial={{ scale: 0 }}
            animate={{ scale: 2 }}
            exit={{ scale: 0 }}
          />
        )}
      </motion.div>
      
      {/* Character name tooltip */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: -10 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-black dark:bg-white text-white dark:text-black text-xs rounded-lg whitespace-nowrap font-medium shadow-lg z-50"
        >
          {character.name}
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-b-black dark:border-b-white" />
        </motion.div>
      )}
    </motion.div>
  );
};

export const AnimeCharactersSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <>
      <DynamicSectionHeader
        icon={Heart}
        title="Inspired by Anime"
        description="Like the heroes in my favorite stories who transform challenges into strength, I draw inspiration from their unwavering spirit, endless growth, and belief that every setback is just another chance to level up"
        id="anime"
        variant="anime"
      />
      
      <section className="relative py-24 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #22c55e 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Main content area with floating characters */}
        <div className="relative h-96 lg:h-[500px] rounded-3xl bg-white/50 dark:bg-black/20 backdrop-blur-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          {/* Floating characters */}
          {animeCharacters.map((character) => (
            <FloatingCharacter
              key={character.id}
              character={character}
              isVisible={isVisible}
            />
          ))}
          
          {/* Central message */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div 
              className="text-center p-8 rounded-2xl bg-white/80 dark:bg-black/60 backdrop-blur-md border border-gray-200 dark:border-gray-600 shadow-xl max-w-md touch-feedback-card"
              whileHover={{ 
                y: -4, 
                scale: 1.02,
                transition: { duration: 0.25 } 
              }}
              whileTap={{ 
                y: -1, 
                scale: 1.01,
                transition: { duration: 0.15 } 
              }}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="text-6xl mb-4 touch-feedback-icon"
                whileHover={{ 
                  y: -2, 
                  scale: 1.1,
                  rotateZ: 15,
                  transition: { duration: 0.2 } 
                }}
                whileTap={{ 
                  y: 1, 
                  scale: 1.05,
                  transition: { duration: 0.1 } 
                }}
              >
                🚀
              </motion.div>
              
              <SimpleContentEnhancer>
                <h3 className="text-xl mb-3 text-black dark:text-white">
                  <SimpleHighlight>"The only way to do great work is to love what you do"</SimpleHighlight>
                </h3>
                <SimpleDescription className="text-gray-600 dark:text-gray-400 text-sm">
                  <em>Passionate about continuous learning and embracing challenges as opportunities to grow and develop new skills in technology and problem-solving.</em>
                </SimpleDescription>
              </SimpleContentEnhancer>
            </motion.div>
          </motion.div>
          
          {/* Floating sparkles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-yellow-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${0.8 + Math.random() * 0.4}rem`
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                y: [0, -20, -40]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeOut"
              }}
            >
              ✨
            </motion.div>
          ))}
        </div>
        
        {/* Anime values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { 
              icon: '💪', 
              title: 'Unwavering Determination', 
              desc: 'I approach every challenge with persistence and determination, believing that with the right strategy and effort, any problem can be solved.'
            },
            { 
              icon: '🌟', 
              title: 'Continuous Learning', 
              desc: 'I embrace a growth mindset, constantly seeking to improve my skills, learn new technologies, and turn every experience into valuable knowledge.'
            },
            { 
              icon: '🤝', 
              title: 'Collaborative Spirit', 
              desc: 'I believe in the power of teamwork and collaboration, where diverse perspectives and skills come together to create innovative solutions.'
            }
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="text-center p-6 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow touch-feedback-card"
              whileHover={{ 
                y: -6, 
                scale: 1.02,
                transition: { duration: 0.25 } 
              }}
              whileTap={{ 
                y: -2, 
                scale: 1.01,
                transition: { duration: 0.15 } 
              }}
            >
              <motion.div 
                className="text-4xl mb-4 touch-feedback-icon"
                whileHover={{ 
                  y: -2, 
                  scale: 1.1,
                  rotateZ: 10,
                  transition: { duration: 0.2 } 
                }}
                whileTap={{ 
                  y: 1, 
                  scale: 1.05,
                  transition: { duration: 0.1 } 
                }}
              >
                {value.icon}
              </motion.div>
              
              <SimpleContentEnhancer>
                <h3 className="text-lg mb-3 text-black dark:text-white">
                  <SimpleHighlight>{value.title}</SimpleHighlight>
                </h3>
                <SimpleDescription className="text-gray-600 dark:text-gray-400 text-sm">
                  <em>{value.desc}</em>
                </SimpleDescription>
              </SimpleContentEnhancer>
            </motion.div>
          ))}
        </motion.div>
        </div>
      </section>
    </>
  );
};