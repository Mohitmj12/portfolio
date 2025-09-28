import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { DynamicSectionHeader } from './DynamicSectionHeader';

import { 
  GraduationCap, 
  Code, 
  MapPin, 
  Zap, 
  Users,
  BookOpen
} from 'lucide-react';

const educationData = [
  {
    type: 'education',
    title: 'BTech Computer Science & Engineering',
    institution: 'Graphic Era Hill University',
    period: '2022 - 2026',
    description: 'Pursuing Computer Science Engineering with a focus on building strong fundamentals in algorithms, data structures, and software development. Learning to create innovative solutions and develop the technical skills needed for modern technology challenges.',
    icon: GraduationCap,
    color: 'from-blue-500 to-purple-600',
    bgColor: '#3b82f6',
    designType: 'education'
  },
  {
    type: 'experience',
    title: 'Web Development & Designing Intern',
    institution: 'Oasis Infobyte',
    period: 'Sep 2025 – Oct 2025',
    description: 'Gained hands-on experience in web development and design, creating responsive user interfaces and working with modern development tools. Focused on building clean, functional websites and learning best practices in frontend development.',
    icon: Code,
    color: 'from-orange-500 to-red-600',
    bgColor: '#f97316',
    designType: 'work'
  }
];

interface StructuralDesignProps {
  type: 'education' | 'work';
  isActive: boolean;
  className?: string;
}

const StructuralDesign: React.FC<StructuralDesignProps> = ({ type, isActive, className = "" }) => {
  const designs = {
    education: (
      <motion.div 
        className="relative w-full h-full bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 border border-border rounded-xl overflow-hidden"
        animate={{ scale: isActive ? [1, 1.02, 1] : 1 }}
        transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
      >
        {/* Rich Campus Environment - Full Coverage */}
        <div className="absolute inset-0">
          {/* Layered Background */}
          <div className="absolute inset-0 bg-gradient-to-t from-green-200/30 via-transparent to-sky-200/20" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 via-transparent to-purple-100/30" />
          
          {/* Campus Sky with Clouds */}
          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-sky-200 to-sky-100/50">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-white/80 rounded-full"
                style={{
                  left: `${10 + i * 15}%`,
                  top: `${10 + (i % 2) * 20}%`,
                  width: `${8 + i * 2}px`,
                  height: `${6 + i * 1.5}px`,
                }}
                animate={{
                  x: isActive ? [0, 10, 0] : [0, 5, 0],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>
          
          {/* Mountain Range Background */}
          <div className="absolute bottom-1/2 left-0 right-0 h-1/3">
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-green-300/60 to-green-200/40" 
                 style={{ clipPath: 'polygon(0 100%, 20% 60%, 40% 80%, 60% 40%, 80% 70%, 100% 50%, 100% 100%)' }} />
            <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-green-400/50 to-green-300/30" 
                 style={{ clipPath: 'polygon(0 100%, 15% 70%, 35% 90%, 55% 50%, 75% 80%, 90% 60%, 100% 100%)' }} />
          </div>
          
          {/* Campus Ground */}
          <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-green-300 to-green-200/80" />
          
          {/* Main University Complex */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={{ 
              y: isActive ? [-2, 2, -2] : [-1, 1, -1]
            }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <div className="relative">
              {/* Central Academic Building */}
              <motion.div
                className="relative w-40 h-28 bg-gradient-to-b from-stone-200 to-stone-300 border-2 border-stone-400 rounded-lg shadow-xl"
                animate={{
                  scale: isActive ? [1, 1.03, 1] : [1, 1.01, 1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {/* Building Floors */}
                <div className="absolute top-2 left-2 right-2 grid grid-cols-4 gap-1">
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-3 h-4 bg-gradient-to-b from-sky-200 to-sky-300 border border-sky-400 rounded-sm relative"
                      animate={{
                        backgroundColor: isActive 
                          ? ['#bae6fd', '#7dd3fc', '#38bdf8', '#bae6fd'] 
                          : ['#bae6fd', '#38bdf8', '#bae6fd']
                      }}
                      transition={{ duration: 3 + i * 0.1, repeat: Infinity }}
                    >
                      {i % 4 === 0 && (
                        <div className="absolute inset-1 bg-yellow-200/50 rounded-xs" />
                      )}
                    </motion.div>
                  ))}
                </div>
                
                {/* Grand Entrance */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-12 h-16 bg-gradient-to-t from-blue-700 to-blue-600 rounded-t-2xl border-2 border-blue-800">
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-10 bg-gradient-to-b from-sky-100 to-sky-200 rounded-lg border border-sky-300" />
                  <div className="absolute right-1 top-8 w-1 h-2 bg-yellow-400 rounded-full shadow-sm" />
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-amber-600 rounded" />
                </div>
                
                {/* University Name Plaque */}
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-800 to-blue-900 text-white text-xs px-3 py-1 rounded-lg font-bold shadow-lg border border-blue-700"
                  animate={{
                    y: isActive ? [0, -1, 0] : [0, -0.5, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  GRAPHIC ERA HILL UNIVERSITY
                </motion.div>
              </motion.div>
              
              {/* Clock Tower */}
              <motion.div
                className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-8 h-16 bg-gradient-to-b from-stone-300 to-stone-400 border-2 border-stone-600 rounded-t-2xl shadow-xl"
                animate={{
                  rotate: isActive ? [0, 0.5, -0.5, 0] : [0, 0.2, -0.2, 0]
                }}
                transition={{ duration: 8, repeat: Infinity }}
              >
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-2 border-gray-500 rounded-full shadow-md">
                  <div className="absolute top-1/2 left-1/2 w-0.5 h-2 bg-black rounded-full transform -translate-x-1/2 -translate-y-1/2 origin-bottom rotate-45" />
                  <div className="absolute top-1/2 left-1/2 w-0.5 h-1.5 bg-black rounded-full transform -translate-x-1/2 -translate-y-1/2 origin-bottom rotate-90" />
                  <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-red-500 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
                </div>
                
                <motion.div
                  className="absolute -top-2 -right-3 w-4 h-3 bg-gradient-to-r from-red-600 to-red-700 border border-red-800 shadow-md"
                  animate={{
                    scaleX: isActive ? [1, 1.2, 1] : [1, 1.1, 1],
                    x: isActive ? [0, 1, 0] : [0, 0.5, 0]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  style={{ clipPath: 'polygon(0 0, 80% 0, 100% 50%, 80% 100%, 0 100%)' }}
                />
              </motion.div>
              
              {/* Side Buildings */}
              <div className="absolute -left-16 top-4 w-12 h-20 bg-gradient-to-b from-gray-200 to-gray-300 border border-gray-400 rounded shadow-lg">
                <div className="absolute top-2 left-1 right-1 grid grid-cols-2 gap-1">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="w-2 h-3 bg-gradient-to-b from-blue-100 to-blue-200 border border-blue-300 rounded-sm" />
                  ))}
                </div>
              </div>
              
              <div className="absolute -right-16 top-6 w-10 h-16 bg-gradient-to-b from-amber-100 to-amber-200 border border-amber-300 rounded shadow-lg">
                <div className="absolute top-2 left-1 right-1 grid grid-cols-2 gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-gradient-to-b from-orange-100 to-orange-200 border border-orange-300 rounded-sm" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Campus Life Elements - Scattered Throughout */}
          
          {/* Library Books Pile */}
          <motion.div
            className="absolute top-12 left-8 space-y-1"
            animate={{
              y: isActive ? [0, -4, 0] : [0, -2, 0],
              rotate: isActive ? [0, 2, -2, 0] : [0, 1, -1, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          >
            {['red', 'blue', 'green', 'purple', 'yellow'].map((color, i) => (
              <div key={i} className={`w-10 h-2 bg-gradient-to-r from-${color}-400 to-${color}-500 border border-${color}-600 rounded shadow-sm transform rotate-${i % 2 ? '1' : '-1'}`} />
            ))}
          </motion.div>
          
          {/* Graduation Caps Floating */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${20 + i * 20}%`,
                top: `${15 + (i % 2) * 30}%`,
              }}
              animate={{
                y: isActive ? [0, -12, 0] : [0, -6, 0],
                rotate: isActive ? [0, 15, -15, 0] : [0, 8, -8, 0]
              }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.7 }}
            >
              <div className="w-6 h-2 bg-gradient-to-r from-gray-800 to-gray-900 rounded shadow-lg" />
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 border border-black shadow-md" 
                   style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
              <motion.div
                className="absolute -right-1 top-0 w-0.5 h-3 bg-yellow-400 rounded-full"
                animate={{
                  rotate: [0, 25, -25, 0],
                  x: [0, 1, -1, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          ))}
          
          {/* Campus Trees - Full Forest */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bottom-0"
              style={{
                left: `${5 + i * 12}%`,
                width: `${12 + i % 3 * 4}px`,
                height: `${20 + i % 4 * 8}px`,
              }}
              animate={{
                scaleY: isActive ? [1, 1.1, 1] : [1, 1.05, 1],
                rotate: isActive ? [0, 1, -1, 0] : [0, 0.5, -0.5, 0]
              }}
              transition={{ duration: 4 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
            >
              <div className={`w-full h-full bg-gradient-to-t from-green-${400 + (i % 3) * 100} to-green-${300 + (i % 3) * 100} rounded-t-full border border-green-${500 + (i % 3) * 100} shadow-md`} />
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-4 bg-amber-600 rounded" />
            </motion.div>
          ))}
          
          {/* Academic Symbols Rain */}
          {['📚', '🎓', '📜', '🏛️', '🔬', '📐', '🖊️', '📊', '💡', '🧮'].map((symbol, i) => (
            <motion.div
              key={symbol}
              className="absolute text-xl opacity-70"
              style={{
                left: `${8 + (i * 9)}%`,
                top: `${12 + (i % 3) * 25}%`,
              }}
              animate={{
                y: isActive ? [0, -15, 0] : [0, -8, 0],
                rotate: isActive ? [0, 20, -20, 0] : [0, 10, -10, 0],
                scale: isActive ? [1, 1.4, 1] : [1, 1.2, 1],
                opacity: isActive ? [0.7, 1, 0.7] : [0.5, 0.8, 0.5]
              }}
              transition={{
                duration: 2.5 + i * 0.2,
                repeat: Infinity,
                delay: i * 0.3
              }}
            >
              {symbol}
            </motion.div>
          ))}
          
          {/* Pathways */}
          <div className="absolute bottom-0 left-1/4 right-1/4 h-4 bg-gradient-to-r from-stone-300 via-stone-200 to-stone-300 rounded-t-lg opacity-60" />
          <div className="absolute bottom-8 left-1/3 w-24 h-2 bg-gradient-to-r from-stone-400 to-stone-300 rounded opacity-50" />
          
          {/* Campus Benches */}
          <div className="absolute bottom-6 left-12 w-8 h-2 bg-gradient-to-r from-amber-600 to-amber-700 rounded shadow-sm" />
          <div className="absolute bottom-6 right-12 w-6 h-2 bg-gradient-to-r from-amber-600 to-amber-700 rounded shadow-sm" />
        </div>
      </motion.div>
    ),

    work: (
      <motion.div 
        className="relative w-full h-full bg-gradient-to-br from-slate-900 via-gray-800 to-zinc-900 border border-border rounded-xl overflow-hidden"
        animate={{ scale: isActive ? [1, 1.02, 1] : 1 }}
        transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
      >
        {/* Immersive Tech Workspace - Full Coverage */}
        <div className="absolute inset-0">
          {/* Layered Tech Background */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 via-transparent to-purple-900/10" />
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 via-transparent to-cyan-900/15" />
          
          {/* Circuit Board Pattern Background */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute bg-green-400 rounded-full"
                style={{
                  left: `${5 + (i * 4.5)}%`,
                  top: `${10 + (i % 4) * 20}%`,
                  width: '2px',
                  height: '2px',
                }}
              />
            ))}
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className={`absolute bg-green-400/50 ${i % 2 ? 'w-8 h-0.5' : 'w-0.5 h-8'}`}
                style={{
                  left: `${10 + (i * 6)}%`,
                  top: `${15 + (i % 3) * 25}%`,
                }}
              />
            ))}
          </div>
          
          {/* Office Environment */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={{ 
              y: isActive ? [-1, 1, -1] : [-0.5, 0.5, -0.5]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="relative w-full h-full">
              
              {/* Extended Desk Setup */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-48 h-6 bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 border border-amber-300 rounded-lg shadow-xl">
                {/* Desk Details */}
                <div className="absolute top-1 left-2 right-2 h-1 bg-amber-300/50 rounded" />
                <div className="absolute -bottom-12 left-4 w-2 h-12 bg-gray-500 rounded shadow-md" />
                <div className="absolute -bottom-12 right-4 w-2 h-12 bg-gray-500 rounded shadow-md" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-20 h-4 bg-gray-400 rounded shadow-sm" />
              </div>
              
              {/* Multi-Monitor Setup */}
              <motion.div
                className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2"
                animate={{
                  scale: isActive ? [1, 1.02, 1] : [1, 1.01, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {/* Main Monitor */}
                <div className="relative w-20 h-12 bg-gradient-to-b from-gray-900 to-black border-2 border-gray-700 rounded shadow-xl">
                  <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 rounded-sm p-1 relative overflow-hidden">
                    {/* VS Code Interface */}
                    <div className="space-y-0.5">
                      <div className="w-full h-0.5 bg-gray-600 rounded" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-0.5 bg-orange-400 rounded" />
                        <div className="w-3 h-0.5 bg-blue-400 rounded" />
                        <div className="w-2 h-0.5 bg-green-400 rounded" />
                      </div>
                      <div className="w-4/5 h-0.5 bg-green-400 rounded" />
                      <div className="w-3/4 h-0.5 bg-blue-400 rounded" />
                      <div className="w-full h-0.5 bg-yellow-400 rounded" />
                      <div className="w-2/3 h-0.5 bg-red-400 rounded" />
                      <div className="w-3/4 h-0.5 bg-purple-400 rounded" />
                    </div>
                    
                    <motion.div
                      className="absolute bottom-1 left-1 w-0.5 h-1 bg-white"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  </div>
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-4 bg-gray-600 rounded-b border border-gray-700" />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-gray-700 rounded" />
                </div>
                
                {/* Secondary Monitor */}
                <motion.div
                  className="relative w-16 h-10 bg-gradient-to-b from-gray-800 to-gray-900 border-2 border-gray-600 rounded shadow-lg"
                  animate={{
                    rotate: isActive ? [0, 1, 0] : [0, 0.5, 0]
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-green-900 to-teal-900 rounded-sm p-1">
                    <div className="space-y-0.5">
                      <div className="w-full h-0.5 bg-green-400 rounded" />
                      <div className="w-3/4 h-0.5 bg-teal-400 rounded" />
                      <div className="w-2/3 h-0.5 bg-emerald-400 rounded" />
                      <div className="w-4/5 h-0.5 bg-cyan-400 rounded" />
                    </div>
                  </div>
                  <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-gray-600 rounded-b" />
                </motion.div>
                
                {/* Third Monitor */}
                <motion.div
                  className="relative w-14 h-9 bg-gradient-to-b from-gray-900 to-black border-2 border-gray-700 rounded shadow-lg transform rotate-3"
                  animate={{
                    rotate: isActive ? [3, 5, 3] : [3, 4, 3]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-orange-900 to-red-900 rounded-sm p-0.5">
                    <div className="space-y-0.5">
                      <div className="w-full h-0.5 bg-orange-400 rounded" />
                      <div className="w-2/3 h-0.5 bg-red-400 rounded" />
                      <div className="w-3/4 h-0.5 bg-yellow-400 rounded" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
              
              {/* Laptop Side Setup */}
              <motion.div
                className="absolute bottom-12 left-8 w-14 h-8 bg-gradient-to-b from-gray-300 to-gray-400 border border-gray-500 rounded shadow-xl"
                animate={{
                  y: isActive ? [0, -1, 0] : [0, -0.5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="w-full h-5 bg-black rounded-t m-0.5 relative overflow-hidden">
                  <div className="absolute top-0.5 left-0.5 right-0.5 h-0.5 bg-blue-500 rounded" />
                  <div className="absolute top-1.5 left-0.5 w-3 h-0.5 bg-green-400 rounded" />
                  <div className="absolute top-2.5 left-0.5 w-4 h-0.5 bg-yellow-400 rounded" />
                </div>
              </motion.div>
              
              {/* Full Keyboard */}
              <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-20 h-4 bg-gradient-to-b from-gray-200 to-gray-300 border border-gray-400 rounded shadow-lg">
                <div className="grid grid-cols-8 gap-0.5 p-0.5">
                  {[...Array(32)].map((_, i) => (
                    <motion.div 
                      key={i} 
                      className="w-1 h-0.5 bg-gray-500 rounded-sm"
                      animate={{
                        backgroundColor: isActive && i % 5 === 0 ? ['#6b7280', '#22c55e', '#6b7280'] : '#6b7280'
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Gaming Mouse */}
              <motion.div
                className="absolute bottom-10 right-16 w-3 h-4 bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 rounded-lg shadow-md"
                animate={{
                  x: isActive ? [0, 1, -1, 0] : [0, 0.5, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="absolute top-0.5 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-red-500/50 rounded-full" />
              </motion.div>
              
              {/* Tech Accessories Everywhere */}
              
              {/* Multiple Coffee Cups */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-5 bg-gradient-to-b from-white to-gray-100 border border-gray-300 rounded shadow-md"
                  style={{
                    left: `${15 + i * 25}%`,
                    top: `${20 + i * 15}%`,
                  }}
                  animate={{
                    y: isActive ? [0, -3, 0] : [0, -1.5, 0],
                    rotate: isActive ? [0, 2, -2, 0] : [0, 1, -1, 0]
                  }}
                  transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
                >
                  <div className="absolute right-0 top-1 w-1 h-2 border border-gray-300 rounded-r-full" style={{ borderLeft: 'none' }} />
                  <motion.div
                    className="absolute -top-1 left-1/2 transform -translate-x-1/2 text-xs"
                    animate={{
                      y: [0, -2, 0],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    ☁
                  </motion.div>
                </motion.div>
              ))}
              
              {/* Smartphones */}
              {[...Array(2)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-6 bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 rounded shadow-md"
                  style={{
                    right: `${10 + i * 15}%`,
                    top: `${25 + i * 20}%`,
                  }}
                  animate={{
                    y: isActive ? [0, -2, 0] : [0, -1, 0]
                  }}
                  transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8 }}
                >
                  <div className="w-full h-4 bg-blue-400 rounded-sm m-0.5" />
                  <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-0.5 bg-gray-600 rounded-full" />
                </motion.div>
              ))}
              
              {/* Headphones */}
              <motion.div
                className="absolute top-12 right-8 w-8 h-6 border-2 border-gray-700 rounded-full relative"
                animate={{
                  rotate: isActive ? [0, 3, -3, 0] : [0, 1.5, -1.5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="absolute top-0 left-1 w-2 h-2 bg-gray-800 rounded border border-gray-900" />
                <div className="absolute top-0 right-1 w-2 h-2 bg-gray-800 rounded border border-gray-900" />
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-gray-700 rounded-t-full border border-gray-800" />
              </motion.div>
              
              {/* Sticky Notes Wall */}
              <div className="absolute top-8 left-12 grid grid-cols-2 gap-1">
                {['yellow', 'pink', 'green', 'blue', 'orange', 'purple'].map((color, i) => (
                  <motion.div
                    key={color}
                    className={`w-4 h-4 bg-${color}-300 border border-${color}-400 rounded-sm shadow-sm`}
                    style={{ transform: `rotate(${(i % 2 ? 1 : -1) * (i + 1) * 2}deg)` }}
                    animate={{
                      scale: isActive ? [1, 1.05, 1] : [1, 1.02, 1]
                    }}
                    transition={{ duration: 2 + i * 0.2, repeat: Infinity, delay: i * 0.3 }}
                  />
                ))}
              </div>
              
              {/* Office Plants */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bg-gradient-to-t from-green-600 to-green-400 rounded-t-full border border-green-700"
                  style={{
                    left: `${8 + i * 22}%`,
                    bottom: '0px',
                    width: `${8 + i * 2}px`,
                    height: `${12 + i * 3}px`,
                  }}
                  animate={{
                    scaleY: isActive ? [1, 1.1, 1] : [1, 1.05, 1],
                    rotate: isActive ? [0, 1, -1, 0] : [0, 0.5, -0.5, 0]
                  }}
                  transition={{ duration: 4 + i * 0.5, repeat: Infinity, delay: i * 0.7 }}
                >
                  <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-amber-600 rounded`} />
                </motion.div>
              ))}
              
              {/* Floating Tech Icons */}
              {['💻', '⚡', '🚀', '🔧', '📱', '⌨️', '🖱️', '💾', '🔌', '📡'].map((symbol, i) => (
                <motion.div
                  key={symbol}
                  className="absolute text-lg opacity-80"
                  style={{
                    left: `${8 + (i * 9)}%`,
                    top: `${10 + (i % 4) * 20}%`,
                  }}
                  animate={{
                    y: isActive ? [0, -10, 0] : [0, -5, 0],
                    rotate: isActive ? [0, 15, -15, 0] : [0, 8, -8, 0],
                    scale: isActive ? [1, 1.3, 1] : [1, 1.15, 1],
                    opacity: isActive ? [0.8, 1, 0.8] : [0.6, 0.8, 0.6]
                  }}
                  transition={{
                    duration: 2 + i * 0.1,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                >
                  {symbol}
                </motion.div>
              ))}
              
              {/* Code Particles */}
              {['{}', '()', '[]', '<>', '==', '!=', '&&', '||'].map((code, i) => (
                <motion.div
                  key={code}
                  className="absolute text-sm text-green-400 font-mono opacity-60"
                  style={{
                    left: `${15 + (i * 10)}%`,
                    top: `${15 + (i % 3) * 25}%`,
                  }}
                  animate={{
                    y: isActive ? [0, -8, 0] : [0, -4, 0],
                    opacity: isActive ? [0.6, 1, 0.6] : [0.4, 0.6, 0.4]
                  }}
                  transition={{
                    duration: 1.5 + i * 0.2,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                >
                  {code}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    )
  };

  return designs[type];
};

interface ContextualDesignDisplayProps {
  designType: 'education' | 'work';
  title: string;
  isActive: boolean;
  className?: string;
}

const ContextualDesignDisplay: React.FC<ContextualDesignDisplayProps> = ({ 
  designType, 
  title, 
  isActive, 
  className = "" 
}) => {
  return (
    <motion.div
      className={`relative bg-gradient-to-br from-muted/20 via-background to-muted/10 border border-border rounded-2xl overflow-hidden ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ 
        opacity: isActive ? 1 : 0.6, 
        scale: isActive ? 1 : 0.98,
        borderColor: isActive ? 'rgba(var(--primary), 0.3)' : 'rgba(var(--border), 1)'
      }}
      transition={{ duration: 0.8 }}
    >
      <StructuralDesign type={designType} isActive={isActive} />
      
      {/* Floating particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/30 rounded-full"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: isActive ? [0, -15, 0] : [0, -5, 0],
            opacity: isActive ? [0.3, 1, 0.3] : [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </motion.div>
  );
};

export const EducationExperienceWithContextualImages: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0); // Start with 0 to show first image initially
  const [activeConnection, setActiveConnection] = useState<number | null>(null);
  const [currentDesignType, setCurrentDesignType] = useState<'education' | 'work'>('education');
  const [currentTitle, setCurrentTitle] = useState(educationData[0].title);
  
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Update contextual design based on which card is in view
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      
      // Find which card is most visible in the viewport
      let bestIndex = 0;
      let bestVisibility = 0;
      
      cardRefs.current.forEach((cardRef, index) => {
        if (cardRef) {
          const rect = cardRef.getBoundingClientRect();
          
          // Calculate how much of the card is visible
          const visibleTop = Math.max(0, Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0));
          const visibility = visibleTop / rect.height;
          
          // Prioritize cards that are more than 20% visible and closest to center
          if (visibility > 0.2 && visibility > bestVisibility) {
            bestIndex = index;
            bestVisibility = visibility;
          }
        }
      });
      
      if (bestIndex !== currentIndex) {
        setCurrentIndex(bestIndex);
        setCurrentDesignType(educationData[bestIndex].designType as 'education' | 'work');
        setCurrentTitle(educationData[bestIndex].title);
      }
    };

    // Initial check
    handleScroll();
    
    // Add scroll listener with throttling
    let timeoutId: NodeJS.Timeout;
    const throttledScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 100);
    };
    
    window.addEventListener('scroll', throttledScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      clearTimeout(timeoutId);
    };
  }, []); // Remove currentIndex dependency to prevent infinite loop

  return (
    <>
      <DynamicSectionHeader
        icon={BookOpen}
        title="Educational Journey & Experience"
        description="From academic foundations to real-world applications, explore my growth through education and professional experiences"
        id="education"
        variant="education"
      />
      
      <section className="relative py-32 bg-gradient-to-b from-background via-muted/5 to-background overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(var(--primary), 0.1) 0%, transparent 50%), 
                             radial-gradient(circle at 80% 50%, rgba(var(--primary), 0.05) 0%, transparent 50%)`
          }} />
        </div>

        <div className="container mx-auto px-6 relative z-10">

        <div className="space-y-16">
          {educationData.map((item, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={index}
                ref={(el) => cardRefs.current[index] = el}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                onHoverStart={() => {
                  setHoveredIndex(index);
                  setActiveConnection(index);
                }}
                onHoverEnd={() => {
                  setHoveredIndex(null);
                  setActiveConnection(null);
                }}
                className="group relative"
              >
                <div className={`grid lg:grid-cols-12 gap-8 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Content Card */}
                  <div className={`${isEven ? 'lg:col-span-7' : 'lg:col-span-7 lg:col-start-6'}`}>
                    <motion.div 
                      className="relative p-8 border-2 rounded-lg bg-gradient-to-br from-card via-card to-muted/10 touch-feedback-card cursor-pointer"
                      style={{
                        borderColor: hoveredIndex === index ? `${item.bgColor}60` : 'var(--border)'
                      }}
                      whileHover={{ 
                        y: -6, 
                        scale: 1.02,
                        boxShadow: "0 20px 40px -8px rgba(0, 0, 0, 0.15)",
                        borderColor: item.bgColor,
                        transition: { duration: 0.3 } 
                      }}
                      whileTap={{ 
                        y: -2, 
                        scale: 1.01,
                        transition: { duration: 0.15 } 
                      }}
                    >
                      {/* Gradient overlay on hover */}
                      <motion.div
                        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `linear-gradient(135deg, ${item.bgColor}15 0%, transparent 50%, ${item.bgColor}10 100%)`
                        }}
                      />
                      
                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex items-start gap-4 mb-6">
                          <motion.div
                            className="p-3 rounded-xl border-2 shadow-lg"
                            style={{
                              backgroundColor: hoveredIndex === index ? `${item.bgColor}20` : 'transparent',
                              borderColor: hoveredIndex === index ? item.bgColor : 'var(--border)'
                            }}
                            animate={{
                              scale: hoveredIndex === index ? [1, 1.2, 1.1] : [1, 1.05, 1],
                              rotate: hoveredIndex === index ? [0, 10, -5, 5] : [0, 2, -2, 0],
                              y: hoveredIndex === index ? [0, -2, 0] : [0, -1, 0]
                            }}
                            transition={{ 
                              type: "spring", 
                              stiffness: 200, 
                              damping: 15,
                              duration: hoveredIndex === index ? 0.6 : 2,
                              repeat: hoveredIndex === index ? 0 : Infinity
                            }}
                          >
                            <motion.div
                              animate={{
                                rotate: hoveredIndex === index ? [0, 360] : [0, 15, -15, 0],
                                scale: hoveredIndex === index ? [1, 1.1, 1] : [1, 1.05, 1]
                              }}
                              transition={{
                                duration: hoveredIndex === index ? 0.8 : 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            >
                              <item.icon 
                                className="w-6 h-6"
                                style={{ color: hoveredIndex === index ? item.bgColor : 'var(--foreground)' }}
                              />
                            </motion.div>
                          </motion.div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <Badge 
                                variant="secondary" 
                                className="capitalize text-sm px-3 py-1"
                                style={{
                                  backgroundColor: hoveredIndex === index ? `${item.bgColor}20` : 'var(--secondary)',
                                  color: hoveredIndex === index ? item.bgColor : 'var(--secondary-foreground)'
                                }}
                              >
                                {item.type}
                              </Badge>
                              <span className="text-sm text-muted-foreground font-medium">
                                {item.period}
                              </span>
                            </div>
                            
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                              {item.title}
                            </h3>
                            
                            <div className="flex items-center gap-2 text-muted-foreground mb-4">
                              <MapPin className="w-4 h-4" />
                              <span className="text-sm">{item.institution}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Description */}
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {item.description}
                        </p>
                        

                      </div>
                      
                      {/* Connection line to contextual design */}
                      {hoveredIndex === index && (
                        <motion.div
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: 1, opacity: 1 }}
                          exit={{ scaleX: 0, opacity: 0 }}
                          className={`absolute ${isEven ? '-right-6' : '-left-6'} top-1/2 transform -translate-y-1/2 w-6 h-0.5 ${isEven ? 'origin-left' : 'origin-right'}`}
                          style={{ backgroundColor: item.bgColor }}
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Contextual Design Display */}
                  <div className={`${isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:col-start-1'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <ContextualDesignDisplay
                        designType={item.designType as 'education' | 'work'}
                        title={item.title}
                        isActive={hoveredIndex === index || currentIndex === index}
                        className="h-80 lg:h-96"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        </div>
      </section>
    </>
  );
};