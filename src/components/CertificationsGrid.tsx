import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Award, Calendar, Hash, Shield } from 'lucide-react';
import { DynamicSectionHeader } from './DynamicSectionHeader';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  logo: string;
  badgeImage?: string;
  color: string;
  description?: string;
}

const certifications: Certification[] = [
  {
    id: 'oracle-ai-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    issueDate: 'Sep 2025',
    expiryDate: 'Sep 2027',
    logo: '/logos/oracle-logo.svg',
    color: '#f80000',
    description: 'Comprehensive AI foundations certification covering cloud infrastructure and AI services'
  },
  {
    id: 'bcg-genai-simulation',
    title: 'BCG - GenAI Job Simulation',
    issuer: 'Forage',
    issueDate: 'Aug 2025',
    credentialId: 'PKryh85T5NQYJnEHo',
    logo: '/logos/forage-logo.svg',
    color: '#1a73e8',
    description: 'Practical experience in generative AI applications for business consulting'
  },
  {
    id: 'reactjs-infosys',
    title: 'ReactJS',
    issuer: 'Infosys Springboard',
    issueDate: 'Jul 2025',
    logo: '/logos/infosys-logo.svg',
    color: '#0099cc',
    description: 'Completion certificate for ReactJS development and modern web applications'
  },
  {
    id: 'genai-intro-ibm',
    title: 'Generative AI: Introduction and Applications',
    issuer: 'IBM',
    issueDate: 'May 2025',
    credentialId: 'ONSOKWM2F06F',
    logo: '/logos/ibm-logo.svg',
    color: '#054ada',
    description: 'Foundational knowledge in generative AI technologies and practical applications'
  },
  {
    id: 'ask-questions-google',
    title: 'Ask Questions to Make Data-Driven Decisions',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: '3UQ1XJ3OPJBK',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Data analytics methodology focusing on asking the right questions for insights'
  },
  {
    id: 'data-analysis-r',
    title: 'Data Analysis with R Programming',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: 'L14J5S0MI3RP',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Advanced R programming for statistical analysis and data visualization'
  },
  {
    id: 'foundations-data',
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: 'MNCYY3OOJNV9',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Foundational concepts in data analytics and the data ecosystem'
  },
  {
    id: 'gcp-fundamentals',
    title: 'Google Cloud Fundamentals: Core Infrastructure',
    issuer: 'Google Cloud Skills Boost',
    issueDate: 'Apr 2025',
    credentialId: '5F4KJA8K8NE2',
    logo: '/logos/google-cloud-logo.svg',
    color: '#4285f4',
    description: 'Core infrastructure concepts and services in Google Cloud Platform'
  },
  {
    id: 'data-analytics-capstone',
    title: 'Google Data Analytics Capstone: Complete a Case Study',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: 'JZSS769R4TCG',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Comprehensive case study demonstrating end-to-end data analytics skills'
  },
  {
    id: 'data-analytics-specialization',
    title: 'Google Data Analytics Specialization',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: '0UBRIZZC3X0Y',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Complete specialization covering all aspects of data analytics workflow'
  },
  {
    id: 'prepare-data-exploration',
    title: 'Prepare Data for Exploration',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: '3PYMG3XA75HS',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Data preparation techniques and methodologies for effective analysis'
  },
  {
    id: 'process-data-clean',
    title: 'Process Data from Dirty to Clean',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: 'N4EL96009VQ1',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Data cleaning and processing techniques for reliable analytics'
  },
  {
    id: 'share-data-visualization',
    title: 'Share Data Through the Art of Visualization',
    issuer: 'Google',
    issueDate: 'Apr 2025',
    credentialId: 'HGV2234MSIX4',
    logo: '/logos/google-logo.svg',
    color: '#4285f4',
    description: 'Data visualization principles and tools for effective communication'
  },
  {
    id: 'genai-data-analytics-meta',
    title: 'GenAI in Data Analytics',
    issuer: 'Meta',
    issueDate: 'Feb 2025',
    credentialId: '2FS5VGN3RVKC',
    logo: '/logos/meta-logo.svg',
    color: '#1877f2',
    description: 'Application of generative AI technologies in data analytics workflows'
  },
  {
    id: 'ml-python-infosys',
    title: 'Explore Machine Learning using Python',
    issuer: 'Infosys Springboard',
    issueDate: 'Nov 2024',
    logo: '/logos/infosys-logo.svg',
    color: '#0099cc',
    description: 'Machine learning fundamentals and implementation using Python'
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon',
    issueDate: 'Completion Certificate',
    logo: '/logos/aws-logo.svg',
    color: '#ff9900',
    description: 'Essential AWS cloud concepts and services for cloud practitioners'
  }
];

export function CertificationsGrid() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const formatDate = (dateStr: string) => {
    if (dateStr === 'Completion Certificate') return 'Completed';
    return dateStr;
  };

  // Duplicate certifications for seamless loop
  const duplicatedCertifications = [...certifications, ...certifications];

  return (
    <>
      <DynamicSectionHeader
        icon={Shield}
        title="Professional Certifications"
        description="Verified credentials demonstrating expertise across AI/ML, Data Science, Cloud Computing, and Web Development"
        id="certifications"
        variant="certifications"
      />
      
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-6">

        {/* Auto-Scrolling Certifications Carousel */}
        <div className="relative">
          {/* Gradient Overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          {/* Scrolling Container */}
          <div className="flex animate-scroll gap-6" 
               style={{
                 animation: 'scroll 120s linear infinite',
                 width: 'fit-content'
               }}>
            {duplicatedCertifications.map((cert, index) => (
              <motion.div
                key={`${cert.id}-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: (index % certifications.length) * 0.05 }}
                className="group relative flex-shrink-0 cursor-pointer"
                onMouseEnter={() => setHoveredCard(cert.id)}
                onMouseLeave={() => setHoveredCard(null)}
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
                {/* Main Card */}
                <div 
                  className="relative bg-card border border-border rounded-2xl p-6 shadow-lg touch-feedback-card flex flex-col w-80 h-96"
                  style={{
                    borderColor: hoveredCard === cert.id ? `${cert.color}40` : undefined,
                    boxShadow: hoveredCard === cert.id ? `0 20px 40px ${cert.color}20, 0 8px 16px rgba(0,0,0,0.1)` : undefined
                  }}
                >
                  {/* Logo and Badge Section */}
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{ 
                        backgroundColor: hoveredCard === cert.id ? `${cert.color}15` : 'var(--muted)',
                        borderColor: `${cert.color}30`
                      }}
                    >
                      {/* Placeholder for logo - in real implementation, use actual logos */}
                      <div 
                        className="w-8 h-8 rounded"
                        style={{ backgroundColor: cert.color }}
                      />
                    </div>
                    
                    {cert.badgeImage && (
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <Award className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    {/* Title and Issuer */}
                    <div className="mb-4">
                      <h3 className="mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {cert.title}
                      </h3>
                      <p 
                        className="text-sm font-medium transition-colors"
                        style={{ color: hoveredCard === cert.id ? cert.color : 'var(--muted-foreground)' }}
                      >
                        {cert.issuer}
                      </p>
                    </div>

                    {/* Date Information */}
                    <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(cert.issueDate)}</span>
                      {cert.expiryDate && (
                        <>
                          <span>•</span>
                          <span>Exp: {cert.expiryDate}</span>
                        </>
                      )}
                    </div>

                    {/* Description (visible on hover) */}
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ 
                        opacity: hoveredCard === cert.id ? 1 : 0,
                        height: hoveredCard === cert.id ? 'auto' : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden mb-4"
                    >
                      {cert.description && (
                        <p className="text-sm text-muted-foreground">
                          {cert.description}
                        </p>
                      )}
                    </motion.div>

                    {/* Credential ID and Action */}
                    <div className="mt-auto">
                      {cert.credentialId && (
                        <div className="flex items-center gap-2 mb-3 text-sm">
                          <Hash className="w-4 h-4 text-muted-foreground" />
                          <span className="text-muted-foreground font-mono text-xs">
                            {cert.credentialId}
                          </span>
                        </div>
                      )}

                      {/* Show Credential Button */}
                      <motion.button
                        className="w-full py-2 px-4 rounded-lg border transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                        style={{
                          borderColor: hoveredCard === cert.id ? cert.color : 'var(--border)',
                          backgroundColor: hoveredCard === cert.id ? `${cert.color}10` : 'transparent',
                          color: hoveredCard === cert.id ? cert.color : 'var(--muted-foreground)'
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Show Credential
                      </motion.button>
                    </div>
                  </div>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredCard === cert.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      background: `linear-gradient(135deg, ${cert.color}20, transparent, ${cert.color}20)`,
                      padding: '1px'
                    }}
                  />
                </div>

                {/* Floating Effect */}
                {hoveredCard === cert.id && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none -z-10"
                    initial={{ opacity: 0, scale: 1 }}
                    animate={{ opacity: 1, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      background: `radial-gradient(circle at center, ${cert.color}15, transparent 70%)`,
                      filter: 'blur(20px)'
                    }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Control Hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-8"
        >
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              ⏸️
            </motion.span>
            Hover over any card to pause auto-scroll
          </p>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">16</div>
              <div className="text-sm text-muted-foreground">Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">6</div>
              <div className="text-sm text-muted-foreground">Organizations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">4</div>
              <div className="text-sm text-muted-foreground">Domains</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">2025</div>
              <div className="text-sm text-muted-foreground">Latest Year</div>
            </div>
          </div>
        </motion.div>
        </div>
      </section>
    </>
  );
}