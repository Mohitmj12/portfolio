import React from 'react';
import { motion } from 'motion/react';

interface WireframeIllustrationProps {
  className?: string;
  variant?: 'ai-brain' | 'network-globe' | 'data-cloud' | 'education-experience';
  animated?: boolean;
}

export const WireframeIllustration: React.FC<WireframeIllustrationProps> = ({ 
  className = "", 
  variant = "ai-brain",
  animated = true 
}) => {
  // Education & Experience wireframe coordinates
  const educationNodes = [
    // University Building Structure (left side)
    { id: 'uni-base', x: 120, y: 320, size: 4, type: 'secondary' },
    { id: 'uni-pillar1', x: 100, y: 280, size: 3, type: 'tertiary' },
    { id: 'uni-pillar2', x: 140, y: 280, size: 3, type: 'tertiary' },
    { id: 'uni-roof1', x: 80, y: 240, size: 3, type: 'tertiary' },
    { id: 'uni-roof2', x: 120, y: 220, size: 4, type: 'secondary' },
    { id: 'uni-roof3', x: 160, y: 240, size: 3, type: 'tertiary' },
    { id: 'uni-flag', x: 120, y: 200, size: 5, type: 'primary' },
    
    // Academic Elements
    { id: 'book1', x: 80, y: 300, size: 3, type: 'data' },
    { id: 'book2', x: 90, y: 295, size: 3, type: 'data' },
    { id: 'book3', x: 100, y: 290, size: 3, type: 'data' },
    { id: 'grad-cap', x: 140, y: 200, size: 6, type: 'core' },
    
    // Computer Science Concepts (center-left)
    { id: 'algorithm', x: 200, y: 150, size: 6, type: 'primary' },
    { id: 'data-struct', x: 180, y: 200, size: 6, type: 'primary' },
    { id: 'ml-node', x: 220, y: 250, size: 6, type: 'primary' },
    { id: 'software-eng', x: 160, y: 300, size: 6, type: 'primary' },
    
    // Coding Workspace (center-right)
    { id: 'monitor', x: 400, y: 200, size: 8, type: 'core' },
    { id: 'keyboard', x: 400, y: 250, size: 4, type: 'secondary' },
    { id: 'mouse', x: 430, y: 240, size: 3, type: 'tertiary' },
    { id: 'code-editor', x: 400, y: 180, size: 5, type: 'data' },
    
    // Web Development Stack (right side)
    { id: 'html', x: 480, y: 150, size: 5, type: 'secondary' },
    { id: 'css', x: 500, y: 180, size: 5, type: 'secondary' },
    { id: 'javascript', x: 480, y: 210, size: 5, type: 'secondary' },
    { id: 'responsive', x: 520, y: 200, size: 6, type: 'primary' },
    
    // Project/Internship Connection
    { id: 'project1', x: 450, y: 280, size: 4, type: 'data' },
    { id: 'project2', x: 480, y: 300, size: 4, type: 'data' },
    { id: 'internship', x: 520, y: 260, size: 7, type: 'core' },
    
    // Skills Network (top)
    { id: 'skill-hub', x: 320, y: 100, size: 8, type: 'core' },
    { id: 'problem-solving', x: 280, y: 80, size: 4, type: 'secondary' },
    { id: 'teamwork', x: 360, y: 80, size: 4, type: 'secondary' },
    { id: 'innovation', x: 320, y: 60, size: 5, type: 'primary' },
    
    // Experience Timeline (bottom)
    { id: 'timeline-start', x: 150, y: 350, size: 4, type: 'pathway' },
    { id: 'timeline-mid', x: 320, y: 350, size: 4, type: 'pathway' },
    { id: 'timeline-end', x: 490, y: 350, size: 4, type: 'pathway' },
    
    // Learning Path Connectors
    { id: 'learn1', x: 250, y: 120, size: 3, type: 'tertiary' },
    { id: 'learn2', x: 350, y: 140, size: 3, type: 'tertiary' },
    { id: 'learn3', x: 300, y: 280, size: 3, type: 'tertiary' },
  ];

  const educationConnections = [
    // University Building Structure
    { from: 'uni-base', to: 'uni-pillar1', type: 'secondary' },
    { from: 'uni-base', to: 'uni-pillar2', type: 'secondary' },
    { from: 'uni-pillar1', to: 'uni-roof1', type: 'tertiary' },
    { from: 'uni-pillar2', to: 'uni-roof3', type: 'tertiary' },
    { from: 'uni-roof1', to: 'uni-roof2', type: 'secondary' },
    { from: 'uni-roof3', to: 'uni-roof2', type: 'secondary' },
    { from: 'uni-roof2', to: 'uni-flag', type: 'primary' },
    
    // Academic Books Stack
    { from: 'book1', to: 'book2', type: 'data' },
    { from: 'book2', to: 'book3', type: 'data' },
    { from: 'book3', to: 'data-struct', type: 'pathway' },
    
    // CS Concepts Network
    { from: 'algorithm', to: 'data-struct', type: 'primary' },
    { from: 'data-struct', to: 'ml-node', type: 'primary' },
    { from: 'ml-node', to: 'software-eng', type: 'primary' },
    { from: 'software-eng', to: 'algorithm', type: 'secondary' },
    
    // Education to Skills
    { from: 'grad-cap', to: 'skill-hub', type: 'primary' },
    { from: 'uni-flag', to: 'algorithm', type: 'data' },
    
    // Skills Hub Connections
    { from: 'skill-hub', to: 'problem-solving', type: 'secondary' },
    { from: 'skill-hub', to: 'teamwork', type: 'secondary' },
    { from: 'skill-hub', to: 'innovation', type: 'primary' },
    
    // Workspace Setup
    { from: 'monitor', to: 'keyboard', type: 'secondary' },
    { from: 'keyboard', to: 'mouse', type: 'tertiary' },
    { from: 'monitor', to: 'code-editor', type: 'data' },
    
    // Web Development Stack
    { from: 'html', to: 'css', type: 'secondary' },
    { from: 'css', to: 'javascript', type: 'secondary' },
    { from: 'javascript', to: 'responsive', type: 'primary' },
    { from: 'monitor', to: 'html', type: 'data' },
    
    // Projects & Internship
    { from: 'project1', to: 'project2', type: 'tertiary' },
    { from: 'project2', to: 'internship', type: 'primary' },
    { from: 'responsive', to: 'internship', type: 'data' },
    
    // Learning Connections
    { from: 'algorithm', to: 'learn1', type: 'pathway' },
    { from: 'learn1', to: 'skill-hub', type: 'pathway' },
    { from: 'skill-hub', to: 'learn2', type: 'pathway' },
    { from: 'learn2', to: 'monitor', type: 'pathway' },
    { from: 'software-eng', to: 'learn3', type: 'pathway' },
    { from: 'learn3', to: 'project1', type: 'pathway' },
    
    // Timeline Progression
    { from: 'timeline-start', to: 'timeline-mid', type: 'neural' },
    { from: 'timeline-mid', to: 'timeline-end', type: 'neural' },
    { from: 'uni-base', to: 'timeline-start', type: 'pathway' },
    { from: 'timeline-mid', to: 'monitor', type: 'pathway' },
    { from: 'timeline-end', to: 'internship', type: 'pathway' },
    
    // Cross-domain Connections
    { from: 'data-struct', to: 'code-editor', type: 'data' },
    { from: 'ml-node', to: 'javascript', type: 'data' },
    { from: 'software-eng', to: 'responsive', type: 'data' },
  ];

  // Network Globe coordinates for alternative variant
  const globeNodes = [
    // Core sphere structure (latitude/longitude grid)
    { id: 'center', x: 320, y: 200, size: 8, type: 'core' },
    
    // Equatorial ring
    { id: 'eq1', x: 220, y: 200, size: 5, type: 'primary' },
    { id: 'eq2', x: 420, y: 200, size: 5, type: 'primary' },
    { id: 'eq3', x: 320, y: 100, size: 5, type: 'primary' },
    { id: 'eq4', x: 320, y: 300, size: 5, type: 'primary' },
    
    // Northern hemisphere
    { id: 'n1', x: 280, y: 130, size: 4, type: 'secondary' },
    { id: 'n2', x: 360, y: 130, size: 4, type: 'secondary' },
    { id: 'n3', x: 240, y: 160, size: 4, type: 'secondary' },
    { id: 'n4', x: 400, y: 160, size: 4, type: 'secondary' },
    
    // Southern hemisphere
    { id: 's1', x: 280, y: 270, size: 4, type: 'secondary' },
    { id: 's2', x: 360, y: 270, size: 4, type: 'secondary' },
    { id: 's3', x: 240, y: 240, size: 4, type: 'secondary' },
    { id: 's4', x: 400, y: 240, size: 4, type: 'secondary' },
    
    // Data satellites
    { id: 'sat1', x: 150, y: 100, size: 6, type: 'data' },
    { id: 'sat2', x: 490, y: 100, size: 6, type: 'data' },
    { id: 'sat3', x: 150, y: 300, size: 6, type: 'data' },
    { id: 'sat4', x: 490, y: 300, size: 6, type: 'data' },
    
    // Orbital nodes
    { id: 'orb1', x: 180, y: 150, size: 3, type: 'tertiary' },
    { id: 'orb2', x: 460, y: 150, size: 3, type: 'tertiary' },
    { id: 'orb3', x: 180, y: 250, size: 3, type: 'tertiary' },
    { id: 'orb4', x: 460, y: 250, size: 3, type: 'tertiary' },
  ];

  const globeConnections = [
    // Core to equatorial
    { from: 'center', to: 'eq1', type: 'primary' },
    { from: 'center', to: 'eq2', type: 'primary' },
    { from: 'center', to: 'eq3', type: 'primary' },
    { from: 'center', to: 'eq4', type: 'primary' },
    
    // Hemisphere connections
    { from: 'eq3', to: 'n1', type: 'secondary' },
    { from: 'eq3', to: 'n2', type: 'secondary' },
    { from: 'eq1', to: 'n3', type: 'secondary' },
    { from: 'eq2', to: 'n4', type: 'secondary' },
    
    { from: 'eq4', to: 's1', type: 'secondary' },
    { from: 'eq4', to: 's2', type: 'secondary' },
    { from: 'eq1', to: 's3', type: 'secondary' },
    { from: 'eq2', to: 's4', type: 'secondary' },
    
    // Satellite connections
    { from: 'sat1', to: 'n3', type: 'data' },
    { from: 'sat2', to: 'n4', type: 'data' },
    { from: 'sat3', to: 's3', type: 'data' },
    { from: 'sat4', to: 's4', type: 'data' },
    
    // Orbital paths
    { from: 'orb1', to: 'sat1', type: 'pathway' },
    { from: 'orb2', to: 'sat2', type: 'pathway' },
    { from: 'orb3', to: 'sat3', type: 'pathway' },
    { from: 'orb4', to: 'sat4', type: 'pathway' },
  ];

  // AI Brain Network coordinates and connections
  const brainNodes = [
    // Central core nodes
    { id: 'core1', x: 300, y: 200, size: 8, type: 'core' },
    { id: 'core2', x: 320, y: 180, size: 8, type: 'core' },
    { id: 'core3', x: 340, y: 200, size: 8, type: 'core' },
    { id: 'core4', x: 320, y: 220, size: 8, type: 'core' },
    
    // Left hemisphere
    { id: 'left1', x: 200, y: 150, size: 6, type: 'primary' },
    { id: 'left2', x: 180, y: 180, size: 6, type: 'primary' },
    { id: 'left3', x: 160, y: 210, size: 6, type: 'primary' },
    { id: 'left4', x: 180, y: 240, size: 6, type: 'primary' },
    { id: 'left5', x: 220, y: 260, size: 6, type: 'primary' },
    { id: 'left6', x: 250, y: 280, size: 5, type: 'secondary' },
    { id: 'left7', x: 240, y: 120, size: 5, type: 'secondary' },
    { id: 'left8', x: 160, y: 140, size: 4, type: 'tertiary' },
    { id: 'left9', x: 140, y: 190, size: 4, type: 'tertiary' },
    { id: 'left10', x: 130, y: 230, size: 4, type: 'tertiary' },
    
    // Right hemisphere
    { id: 'right1', x: 440, y: 150, size: 6, type: 'primary' },
    { id: 'right2', x: 460, y: 180, size: 6, type: 'primary' },
    { id: 'right3', x: 480, y: 210, size: 6, type: 'primary' },
    { id: 'right4', x: 460, y: 240, size: 6, type: 'primary' },
    { id: 'right5', x: 420, y: 260, size: 6, type: 'primary' },
    { id: 'right6', x: 390, y: 280, size: 5, type: 'secondary' },
    { id: 'right7', x: 400, y: 120, size: 5, type: 'secondary' },
    { id: 'right8', x: 480, y: 140, size: 4, type: 'tertiary' },
    { id: 'right9', x: 500, y: 190, size: 4, type: 'tertiary' },
    { id: 'right10', x: 510, y: 230, size: 4, type: 'tertiary' },
    
    // Neural pathways
    { id: 'path1', x: 280, y: 100, size: 3, type: 'pathway' },
    { id: 'path2', x: 360, y: 100, size: 3, type: 'pathway' },
    { id: 'path3', x: 200, y: 320, size: 3, type: 'pathway' },
    { id: 'path4', x: 440, y: 320, size: 3, type: 'pathway' },
    { id: 'path5', x: 120, y: 160, size: 3, type: 'pathway' },
    { id: 'path6', x: 520, y: 160, size: 3, type: 'pathway' },
    
    // Data processing nodes
    { id: 'data1', x: 320, y: 80, size: 5, type: 'data' },
    { id: 'data2', x: 100, y: 200, size: 5, type: 'data' },
    { id: 'data3', x: 540, y: 200, size: 5, type: 'data' },
    { id: 'data4', x: 320, y: 340, size: 5, type: 'data' },
  ];

  const brainConnections = [
    // Core interconnections
    { from: 'core1', to: 'core2', type: 'primary' },
    { from: 'core2', to: 'core3', type: 'primary' },
    { from: 'core3', to: 'core4', type: 'primary' },
    { from: 'core4', to: 'core1', type: 'primary' },
    { from: 'core1', to: 'core3', type: 'secondary' },
    { from: 'core2', to: 'core4', type: 'secondary' },
    
    // Left hemisphere connections
    { from: 'core1', to: 'left1', type: 'primary' },
    { from: 'core1', to: 'left2', type: 'primary' },
    { from: 'left1', to: 'left2', type: 'secondary' },
    { from: 'left2', to: 'left3', type: 'secondary' },
    { from: 'left3', to: 'left4', type: 'secondary' },
    { from: 'left4', to: 'left5', type: 'secondary' },
    { from: 'left5', to: 'left6', type: 'tertiary' },
    { from: 'left1', to: 'left7', type: 'tertiary' },
    { from: 'left1', to: 'left8', type: 'pathway' },
    { from: 'left2', to: 'left9', type: 'pathway' },
    { from: 'left3', to: 'left10', type: 'pathway' },
    
    // Right hemisphere connections
    { from: 'core3', to: 'right1', type: 'primary' },
    { from: 'core3', to: 'right2', type: 'primary' },
    { from: 'right1', to: 'right2', type: 'secondary' },
    { from: 'right2', to: 'right3', type: 'secondary' },
    { from: 'right3', to: 'right4', type: 'secondary' },
    { from: 'right4', to: 'right5', type: 'secondary' },
    { from: 'right5', to: 'right6', type: 'tertiary' },
    { from: 'right1', to: 'right7', type: 'tertiary' },
    { from: 'right1', to: 'right8', type: 'pathway' },
    { from: 'right2', to: 'right9', type: 'pathway' },
    { from: 'right3', to: 'right10', type: 'pathway' },
    
    // Cross-hemisphere connections
    { from: 'left1', to: 'right1', type: 'neural' },
    { from: 'left2', to: 'right2', type: 'neural' },
    { from: 'left3', to: 'right3', type: 'neural' },
    { from: 'left4', to: 'right4', type: 'neural' },
    
    // External data connections
    { from: 'data1', to: 'core2', type: 'data' },
    { from: 'data2', to: 'left2', type: 'data' },
    { from: 'data3', to: 'right2', type: 'data' },
    { from: 'data4', to: 'core4', type: 'data' },
    
    // Neural pathways
    { from: 'path1', to: 'left7', type: 'pathway' },
    { from: 'path2', to: 'right7', type: 'pathway' },
    { from: 'path3', to: 'left6', type: 'pathway' },
    { from: 'path4', to: 'right6', type: 'pathway' },
    { from: 'path5', to: 'left8', type: 'pathway' },
    { from: 'path6', to: 'right8', type: 'pathway' },
  ];

  // Select data based on variant
  const nodes = variant === 'network-globe' ? globeNodes : 
                variant === 'education-experience' ? educationNodes : brainNodes;
  const connections = variant === 'network-globe' ? globeConnections : 
                     variant === 'education-experience' ? educationConnections : brainConnections;
  
  const getNodeById = (id: string) => nodes.find(node => node.id === id);

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'core': return 'var(--wind-breaker-green)';
      case 'primary': return 'var(--wind-breaker-green-light)';
      case 'secondary': return 'var(--primary)';
      case 'tertiary': return 'var(--muted-foreground)';
      case 'pathway': return 'var(--accent-foreground)';
      case 'data': return 'var(--wind-breaker-green-dark)';
      default: return 'var(--primary)';
    }
  };

  const getConnectionColor = (type: string) => {
    switch (type) {
      case 'primary': return 'var(--wind-breaker-green)';
      case 'secondary': return 'var(--wind-breaker-green-light)';
      case 'tertiary': return 'var(--primary)';
      case 'neural': return 'var(--wind-breaker-green-dark)';
      case 'data': return 'var(--accent-foreground)';
      case 'pathway': return 'var(--muted-foreground)';
      default: return 'var(--border)';
    }
  };

  const getConnectionWidth = (type: string) => {
    switch (type) {
      case 'primary': return 2;
      case 'secondary': return 1.5;
      case 'neural': return 2.5;
      case 'data': return 3;
      default: return 1;
    }
  };

  return (
    <div className={`absolute inset-0 pointer-events-none opacity-20 ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 640 400"
        fill="none"
        className="w-full h-full"
      >
        {/* Background grid pattern */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="var(--border)"
              strokeWidth="0.5"
              opacity="0.3"
            />
          </pattern>
          
          {/* Gradient definitions */}
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--wind-breaker-green)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--wind-breaker-green-light)" stopOpacity="0.4" />
          </linearGradient>
          
          <radialGradient id="coreGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--wind-breaker-green)" stopOpacity="1" />
            <stop offset="70%" stopColor="var(--wind-breaker-green-light)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          {/* Data flow animation */}
          <linearGradient id="dataFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="var(--wind-breaker-green)" />
            <stop offset="100%" stopColor="transparent" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-100 0; 100 0; -100 0"
              dur="3s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>

        {/* Background grid */}
        <rect width="100%" height="100%" fill="url(#grid)" opacity="0.1" />

        {/* Connections */}
        <g className="connections">
          {connections.map((connection, index) => {
            const fromNode = getNodeById(connection.from);
            const toNode = getNodeById(connection.to);
            
            if (!fromNode || !toNode) return null;

            return (
              <motion.line
                key={index}
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={getConnectionColor(connection.type)}
                strokeWidth={getConnectionWidth(connection.type)}
                strokeOpacity={connection.type === 'data' ? 0.8 : 0.6}
                strokeDasharray={connection.type === 'pathway' ? "5,5" : "none"}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: connection.type === 'data' ? 0.8 : 0.6 
                }}
                transition={{ 
                  duration: 2, 
                  delay: index * 0.05,
                  repeat: connection.type === 'data' ? Infinity : 0,
                  repeatType: connection.type === 'data' ? "reverse" : undefined,
                  repeatDelay: connection.type === 'data' ? 1 : 0
                }}
              />
            );
          })}
        </g>

        {/* Enhanced data flow paths */}
        <g className="data-flows">
          {connections
            .filter(conn => conn.type === 'data')
            .map((connection, index) => {
              const fromNode = getNodeById(connection.from);
              const toNode = getNodeById(connection.to);
              
              if (!fromNode || !toNode) return null;

              return (
                <motion.line
                  key={`flow-${index}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="url(#dataFlow)"
                  strokeWidth="4"
                  strokeOpacity="0.6"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: [0, 1, 0] }}
                  transition={{ 
                    duration: 2,
                    delay: index * 0.5,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                />
              );
            })}
        </g>

        {/* Nodes */}
        <g className="nodes">
          {nodes.map((node, index) => (
            <g key={node.id}>
              {/* Node glow effect */}
              {node.type === 'core' && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.size * 2}
                  fill="url(#coreGradient)"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: animated ? [1, 1.2, 1] : 1,
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ 
                    duration: 3,
                    delay: index * 0.1,
                    repeat: animated ? Infinity : 0
                  }}
                />
              )}
              
              {/* Main node */}
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.size}
                fill={getNodeColor(node.type)}
                stroke={node.type === 'core' ? 'var(--wind-breaker-green-light)' : 'none'}
                strokeWidth={node.type === 'core' ? 2 : 0}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: 1,
                  opacity: 1
                }}
                transition={{ 
                  duration: 0.8,
                  delay: index * 0.03,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={animated ? { 
                  scale: 1.5,
                  opacity: 1 
                } : undefined}
              />
              
              {/* Orbital rings for core nodes */}
              {node.type === 'core' && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.size + 8}
                  fill="none"
                  stroke="var(--wind-breaker-green)"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                  strokeDasharray="2,4"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: animated ? 360 : 0 }}
                  transition={{ 
                    duration: 20,
                    repeat: animated ? Infinity : 0,
                    ease: "linear"
                  }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
              )}
              
              {/* Data pulse for data nodes */}
              {node.type === 'data' && (
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.size}
                  fill="none"
                  stroke="var(--wind-breaker-green-light)"
                  strokeWidth="2"
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ 
                    scale: animated ? [1, 2, 1] : 1,
                    opacity: animated ? [0.8, 0, 0.8] : 0.8
                  }}
                  transition={{ 
                    duration: 2,
                    delay: index * 0.3,
                    repeat: animated ? Infinity : 0
                  }}
                />
              )}
            </g>
          ))}
        </g>

        {/* Information labels */}
        <g className="labels" opacity="0.6">
          <text x="50" y="50" fill="var(--wind-breaker-green)" fontSize="12" fontFamily="monospace">
            {variant === 'network-globe' ? 'GLOBAL NETWORK' : 
             variant === 'education-experience' ? 'EDUCATION & EXPERIENCE' : 'AI NEURAL NETWORK'}
          </text>
          <text x="50" y="70" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            {variant === 'network-globe' ? 'Distributed Architecture' : 
             variant === 'education-experience' ? 'Learning & Development Path' : 'Data Processing Architecture'}
          </text>
          
          <text x="500" y="50" fill="var(--wind-breaker-green)" fontSize="10" fontFamily="monospace">
            ACTIVE NODES: {nodes.length}
          </text>
          <text x="500" y="70" fill="var(--muted-foreground)" fontSize="10" fontFamily="monospace">
            CONNECTIONS: {connections.length}
          </text>
        </g>

        {/* Special elements for education variant */}
        {variant === 'education-experience' && (
          <g className="education-elements" opacity="0.4">
            {/* University Building Outline */}
            <rect x="70" y="240" width="100" height="80" fill="none" stroke="var(--wind-breaker-green)" strokeWidth="1" strokeDasharray="3,3" />
            
            {/* Graduation Cap Outline */}
            <path d="M130,190 L150,190 L150,200 L140,210 L130,200 Z" fill="none" stroke="var(--wind-breaker-green)" strokeWidth="1.5" />
            <path d="M135,185 L145,185" stroke="var(--wind-breaker-green)" strokeWidth="2" />
            
            {/* Computer Monitor Outline */}
            <rect x="380" y="170" width="40" height="30" fill="none" stroke="var(--wind-breaker-green)" strokeWidth="1" strokeDasharray="2,2" />
            <path d="M395,200 L405,200 L402,210 L398,210 Z" fill="none" stroke="var(--wind-breaker-green)" strokeWidth="1" />
            
            {/* Code Brackets */}
            <text x="385" y="185" fill="var(--wind-breaker-green-light)" fontSize="8" fontFamily="monospace" opacity="0.6">{'<>'}</text>
            
            {/* Timeline Arrow */}
            <path d="M140,350 L500,350" stroke="var(--wind-breaker-green)" strokeWidth="2" opacity="0.3" markerEnd="url(#arrowhead)" />
            
            {/* Skills Connection Web */}
            <circle cx="320" cy="100" r="20" fill="none" stroke="var(--wind-breaker-green-light)" strokeWidth="1" strokeDasharray="4,4" opacity="0.3" />
          </g>
        )}

        {/* Arrow marker definition */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="var(--wind-breaker-green)" opacity="0.6" />
          </marker>
        </defs>

        {/* Corner brackets for blueprint feel */}
        <g className="blueprint-corners" stroke="var(--wind-breaker-green)" strokeWidth="2" fill="none" opacity="0.4">
          {/* Top left */}
          <path d="M20,20 L20,50 M20,20 L50,20" />
          {/* Top right */}
          <path d="M620,20 L590,20 M620,20 L620,50" />
          {/* Bottom left */}
          <path d="M20,380 L20,350 M20,380 L50,380" />
          {/* Bottom right */}
          <path d="M620,380 L590,380 M620,380 L620,350" />
        </g>

        {/* Scanning line effect */}
        {animated && (
          <motion.line
            x1="0"
            y1="200"
            x2="640"
            y2="200"
            stroke="var(--wind-breaker-green)"
            strokeWidth="1"
            strokeOpacity="0.3"
            initial={{ x1: 0, x2: 0 }}
            animate={{ x1: 0, x2: 640 }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut"
            }}
          />
        )}
      </svg>
    </div>
  );
};