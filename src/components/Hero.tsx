import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail, Download, Instagram } from 'lucide-react';
import pranjalImage from '../data/pranjal.png'
import { href } from 'react-router-dom';
const Hero: React.FC = () => {
  const scrollingTextRows = [
    { texts: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'MongoDB', 'HTML', 'CSS'], direction: 'left', speed: 50, y: '10%' },
    { texts: ['TailwindCSS', 'Frontend', 'Backend', 'Full Stack', 'Web Development', 'REST APIs', 'WebSockets'], direction: 'right', speed: 40, y: '25%' },
    { texts: ['PostgreSQL', 'MySQL', 'OracleISQL', 'GraphQL', 'Docker', 'AWS', 'Vercel', 'Netlify', 'Git', 'Github'], direction: 'left', speed: 60, y: '40%' },
    { texts: ['Redux', 'Socket.io', 'Prisma', 'Turborepo', 'Webpack', 'Vite', 'ESLint', 'Zod', 'JWT', 'Bcrypt'], direction: 'right', speed: 45, y: '55%' },
    { texts: ['Framer Motion', 'GSAP', 'Three.js', 'WebGL', 'Canvas API', 'Swing', 'AWT'], direction: 'left', speed: 55, y: '70%' },
    { texts: ['Microservices', 'DevOps', 'CI/CD', 'Testing', 'Debugging', 'Performance Optimization', 'Security'], direction: 'right', speed: 35, y: '85%' },
    { texts: ['C++', 'Java', 'Python', 'C', 'Linux', 'VS Code', 'Postman', 'IntelliJ IDEA'], direction: 'left', speed: 50, y: '95%' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/pranjall.05__/", // Replace with your Instagram URL
      label: "Instagram",
      color: "from-pink-500 to-orange-500"
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/pranjal-kandpal-1b534a298/", // Replace with your LinkedIn URL
      label: "LinkedIn",
      color: "from-blue-600 to-blue-400"
    },
    {
      icon: Github,
      href: "https://github.com/pranjal-devs", // Replace with your GitHub URL
      label: "GitHub",
      color: "from-gray-700 to-gray-500"
    }
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-green-900/20 to-gray-900" />

      {/* Infinite scrolling background text */}
      <div className="absolute inset-0">
        {scrollingTextRows.map((row, rowIndex) => (
          <div key={rowIndex} className="absolute w-full overflow-hidden" style={{ top: row.y }}>
            <motion.div
              className="flex whitespace-nowrap"
              animate={{ x: row.direction === 'left' ? [0, -2000] : [0, 2000] }}
              transition={{ duration: row.speed, repeat: Infinity, ease: "linear" }}
            >
              {[...Array(8)].map((_, repeatIndex) => (
                <div key={repeatIndex} className="flex">
                  {row.texts.map((text, textIndex) => (
                    <motion.span
                      key={`${repeatIndex}-${textIndex}`}
                      className="text-xl md:text-3xl lg:text-4xl font-semibold mx-6 bg-gradient-to-r from-green-400/20 via-emerald-400/30 to-green-500/20 bg-clip-text text-transparent select-none"
                      style={{ textShadow: '0 0 20px rgba(34, 197, 94, 0.1)', filter: 'blur(0.4px)' }}
                      whileHover={{ scale: 1.1, textShadow: '0 0 30px rgba(34, 197, 94, 0.3)', filter: 'blur(0px)' }}
                      transition={{ duration: 0.3 }}
                    >
                      {text}
                    </motion.span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-20"
            initial={{ x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200), y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800) }}
            animate={{ 
              y: [null, Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800)], 
              opacity: [0.1, 0.4, 0.1], 
              scale: [1, 1.5, 1] 
            }}
            transition={{ duration: Math.random() * 15 + 10, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      {/* Orbiting Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`orbit-${i}`}
            className="absolute w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-lg shadow-green-400/50"
            initial={{ x: '50%', y: '50%' }}
            animate={{
              x: ['50%', `${50 + Math.cos(0) * (20 + i * 10)}%`, `${50 + Math.cos(Math.PI) * (20 + i * 10)}%`, '50%'],
              y: ['50%', `${50 + Math.sin(0) * (20 + i * 10)}%`, `${50 + Math.sin(Math.PI) * (20 + i * 10)}%`, '50%'],
              scale: [1, 1.5, 1, 0.8, 1],
              opacity: [0.3, 0.8, 0.3, 0.6, 0.3],
            }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear", delay: i * 1.5 }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <div className="backdrop-blur-md bg-black/30 rounded-2xl shadow-lg shadow-green-500/10 border border-green-500/10 p-8 md:p-12">
          {/* Name + Image */}
          <motion.div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-6">
            <motion.h1
              className="text-3xl md:text-5xl font-bold"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.span
                className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              >
                Pranjal Kandpal
              </motion.span>
              <br />
              <motion.span
                className="text-white drop-shadow-lg text-lg md:text-2xl"
                animate={{ textShadow: ['0 0 10px rgba(255,255,255,0.2)', '0 0 30px rgba(255,255,255,0.4)', '0 0 10px rgba(255,255,255,0.2)'] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                Full Stack Developer
              </motion.span>
            </motion.h1>

            {/* Profile Photo */}
            <motion.img
              src={pranjalImage}
              alt="Pranjal Kandpal"
              className="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-green-400 shadow-xl shadow-green-500/40 object-cover"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto drop-shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Passionate Computer Science student building innovative web solutions with modern technologies
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <motion.button
              onClick={() => scrollToSection('#projects')}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-semibold shadow-lg hover:shadow-green-500/25 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.button>
            
            <a
              href="https://docs.google.com/document/d/1J7_Jb9i_IGJGDaMc0HmKLVOxvzq6El2TzMyXHg8_WEQ/edit?tab=t.0#heading=h.mccuzf9triph"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                className="flex items-center gap-2 px-8 py-3 border-2 border-green-500 text-green-400 rounded-full font-semibold hover:bg-green-500/10 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={20} />
                Download CV
              </motion.button>
          </a>
          </motion.div>

          {/* Social Media Icons */}
          <motion.div
            className="flex justify-center items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`p-4 rounded-full bg-gradient-to-r ${social.color} shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    <IconComponent 
                      size={24} 
                      className="text-white drop-shadow-lg" 
                    />
                  </div>
                  
                  {/* Tooltip */}
                  <motion.div
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-1 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    initial={{ opacity: 0, y: 5 }}
                    whileHover={{ opacity: 1, y: 0 }}
                  >
                    {social.label}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black/80"></div>
                  </motion.div>

                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`}></div>
                </motion.a>
              );
            })}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <motion.button
              onClick={() => scrollToSection('#about')}
              className="flex flex-col items-center text-green-400 hover:text-green-300 transition-colors duration-300"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-sm font-medium mb-2">Scroll to explore</span>
              <ChevronDown size={24} />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;