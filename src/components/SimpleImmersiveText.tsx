import React from 'react';
import { motion, useInView } from 'motion/react';

interface SimpleImmersiveTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

// Basic floating text with simple animations
export const SimpleFloatingText: React.FC<SimpleImmersiveTextProps> = ({ 
  children, 
  className = '', 
  delay = 0 
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      className={`touch-feedback-subtle ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      whileTap={{ y: 1, scale: 0.99, transition: { duration: 0.1 } }}
    >
      {children}
    </motion.div>
  );
};

// Enhanced description text
export const SimpleDescription: React.FC<SimpleImmersiveTextProps> = ({ 
  children, 
  className = '', 
  delay = 0 
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      className={`text-muted-foreground touch-feedback ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.7, delay }}
      whileHover={{ y: -2, scale: 1.01, transition: { duration: 0.25 } }}
      whileTap={{ y: 1, scale: 0.98, transition: { duration: 0.1 } }}
    >
      {children}
    </motion.div>
  );
};

// Glowing subtitle
export const SimpleSubtitle: React.FC<SimpleImmersiveTextProps> = ({ 
  children, 
  className = '', 
  delay = 0 
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className={`text-breathing touch-feedback ${className}`}
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ 
        y: -3,
        scale: 1.02,
        transition: { duration: 0.25 } 
      }}
      whileTap={{ 
        y: 1, 
        scale: 0.98,
        transition: { duration: 0.1 } 
      }}
    >
      {children}
    </motion.div>
  );
};

// Shimmer highlight text
export const SimpleHighlight: React.FC<SimpleImmersiveTextProps> = ({ 
  children, 
  className = '', 
  delay = 0 
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.span
      ref={ref}
      className={`touch-feedback-subtle inline-block ${className}`}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        y: -1,
        scale: 1.03, 
        transition: { duration: 0.2 } 
      }}
      whileTap={{ 
        y: 0.5, 
        scale: 1.01, 
        transition: { duration: 0.1 } 
      }}
    >
      {children}
    </motion.span>
  );
};

// Auto-enhance content wrapper
export const SimpleContentEnhancer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const processChildren = (children: React.ReactNode): React.ReactNode => {
    return React.Children.map(children, (child, index) => {
      if (!React.isValidElement(child)) return child;

      // Add immersive effects to different elements
      if (child.type === 'p') {
        return (
          <SimpleFloatingText key={index} delay={index * 0.1} className={child.props.className}>
            {child.props.children}
          </SimpleFloatingText>
        );
      }

      if (child.type === 'h3' || child.type === 'h4') {
        return (
          <SimpleSubtitle key={index} delay={index * 0.1} className={child.props.className}>
            {child.props.children}
          </SimpleSubtitle>
        );
      }

      if (child.type === 'div' && child.props.className?.includes('description')) {
        return (
          <SimpleDescription key={index} delay={index * 0.1} className={child.props.className}>
            {child.props.children}
          </SimpleDescription>
        );
      }

      if (child.type === 'strong' || child.type === 'em') {
        return (
          <SimpleHighlight key={index} delay={index * 0.05} className={child.props.className}>
            {child.props.children}
          </SimpleHighlight>
        );
      }

      // For other elements, recursively process their children
      if (child.props?.children) {
        return React.cloneElement(child, {
          ...child.props,
          children: processChildren(child.props.children)
        });
      }

      return child;
    });
  };

  return (
    <div className={`relative ${className}`}>
      {processChildren(children)}
    </div>
  );
};