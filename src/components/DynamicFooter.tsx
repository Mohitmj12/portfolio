import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Heart, Github, Linkedin, Mail, ExternalLink, Send } from 'lucide-react';

interface FloatingOrb {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
}

export const DynamicFooter: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [orbs, setOrbs] = useState<FloatingOrb[]>([]);
  const [visitorLocation, setVisitorLocation] = useState<string>('');
  const [formData, setFormData] = useState({ email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Create floating orbs
  useEffect(() => {
    const createOrbs = () => {
      const newOrbs: FloatingOrb[] = [];
      for (let i = 0; i < 15; i++) {
        newOrbs.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 200 + 50,
          color: ['#22c55e', '#16a34a', '#15803d', '#14532d', '#059669'][Math.floor(Math.random() * 5)],
          duration: Math.random() * 20 + 15,
        });
      }
      setOrbs(newOrbs);
    };

    createOrbs();
  }, []);

  // Mouse tracking for interactive effects
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  // Get visitor location
  useEffect(() => {
    const getLocation = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        setVisitorLocation(`${data.city || 'Unknown'}, ${data.country_name || 'Unknown'}`);
      } catch (error) {
        setVisitorLocation('Location unavailable');
      }
    };

    getLocation();
  }, []);

  // Handle form submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    setFormData({ email: '', message: '' });
    setIsSubmitting(false);
    alert('Message sent! I\'ll get back to you soon.');
  };

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Mail className="w-5 h-5" />, href: "#", label: "Email" },
  ];

  return (
    <footer 
      className="relative overflow-hidden bg-footer-professional text-white"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Mesh */}
      <div className="absolute inset-0">
        {/* Gradient Mesh */}
        <div className="absolute inset-0 opacity-30">
          <div 
            className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-green-500/20 via-transparent to-transparent"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(34, 197, 94, 0.2) 0%, transparent 50%)`,
            }}
          />
        </div>

        {/* Floating Orbs */}
        {orbs.map((orb) => (
          <motion.div
            key={orb.id}
            className="absolute rounded-full mix-blend-screen filter blur-xl opacity-20"
            style={{
              width: orb.size,
              height: orb.size,
              backgroundColor: orb.color,
              left: `${orb.x}%`,
              top: `${orb.y}%`,
            }}
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -100, 50, 0],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Animated Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          {[...Array(5)].map((_, i) => (
            <motion.path
              key={i}
              d={`M${i * 25},0 Q${50 + i * 10},${50 + i * 5} ${100 + i * 15},100`}
              stroke="url(#lineGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
                  Mohit Joshi
                </h3>
                <p className="text-gray-300 mb-4">
                  Data Analyst & Developer
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Turning complex data into meaningful insights through innovative web technologies.
                </p>
              </div>

              {/* Location */}
              <motion.div
                className="flex flex-col space-y-2"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center space-x-2 px-3 py-1 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 w-fit">
                  <MapPin className="w-3 h-3 text-green-400" />
                  <span className="text-xs text-gray-300">Uttarakhand, India</span>
                </div>
                {visitorLocation && (
                  <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/10 backdrop-blur-sm rounded-full border border-green-500/20 w-fit">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-300">Visitor from {visitorLocation}</span>
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold mb-4 text-white">Navigation</h4>
              <ul className="space-y-2">
                {['Home', 'About', 'Projects', 'Certifications', 'Experience'].map((link) => (
                  <li key={link}>
                    <motion.a
                      href={`#${link.toLowerCase() === 'home' ? 'hero' : link.toLowerCase() === 'experience' ? 'education' : link.toLowerCase()}`}
                      className="text-gray-400 hover:text-green-400 transition-colors duration-300 flex items-center group text-sm"
                      whileHover={{ x: 3 }}
                    >
                      <ExternalLink className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Quick Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold mb-4 text-white">Contact Form</h4>
              <form className="space-y-3" onSubmit={handleFormSubmit}>
                <div>
                  <input
                    type="email"
                    placeholder="Your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 text-sm focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting || !formData.email || !formData.message}
                  className="w-full px-4 py-2 bg-send-button hover:bg-send-button disabled:bg-gray-600 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                  whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Social Connect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold mb-4 text-white">Social</h4>
              <div className="flex flex-col space-y-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    className="flex items-center space-x-3 text-gray-400 hover:text-green-400 transition-colors duration-300 group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="p-2 bg-white/5 rounded-lg group-hover:bg-green-500/10 transition-colors duration-300">
                      {social.icon}
                    </div>
                    <span className="text-sm">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-white/10"
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-2 text-gray-400">
                <span>© 2024 Mohit Joshi. Built with</span>
                <Heart className="w-4 h-4 text-red-400 animate-pulse" />
                <span>and lots of ☕</span>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="hover:text-green-400 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </motion.span>
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="hover:text-green-400 transition-colors cursor-pointer"
                >
                  Terms of Service
                </motion.span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Particles on Hover */}
      <div 
        className="absolute pointer-events-none"
        style={{
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <motion.div
          className="w-4 h-4 bg-green-400 rounded-full opacity-20 blur-sm"
          animate={{
            scale: [1, 2, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </footer>
  );
};