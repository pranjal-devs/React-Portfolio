import React, { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

// Mock data for demonstration
const SkillsInfo = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Tailwind", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" }
    ]
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" }
    ]
  },
  {
    title: "Tools & Design",
    skills: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Figma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Photoshop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "Webpack", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webpack/webpack-original.svg" }
    ]
  },
  {
    title: "Mobile & Others",
    skills: [
      { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
      { name: "GraphQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
      { name: "Redux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
      { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
      { name: "Jest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" }
    ]
  }
];

const Skills: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  // Header animation variants
  const headerVariants = {
    hidden: { 
      opacity: 0, 
      y: -50,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }
    }
  };

  // Category card variants
  const categoryVariants = {
    hidden: { 
      opacity: 0, 
      y: 80,
      rotateX: -15
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        type: "spring",
        stiffness: 80
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      rotateX: 5,
      boxShadow: "0 25px 50px rgba(6, 182, 212, 0.3)",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  // Skill item variants
  const skillVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0,
      rotateY: -90
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    },
    hover: {
      scale: 1.15,
      rotateY: 10,
      rotateX: 10,
      z: 50,
      boxShadow: "0 15px 30px rgba(6, 182, 212, 0.4)",
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.95,
      rotateY: -5,
      transition: {
        duration: 0.1
      }
    }
  };

  // Floating particles animation
  const particleVariants = {
    animate: {
      y: [-20, -60, -20],
      x: [-10, 10, -10],
      opacity: [0.3, 0.8, 0.3],
      scale: [0.8, 1.2, 0.8],
      rotate: [0, 180, 360],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Title text animation
  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      rotateX: -90
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const titleText = "Skills & Technologies";

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900/20 to-cyan-900/20 min-h-screen">
      {/* Animated background particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          //@ts-ignore
          variants={particleVariants}
          animate="animate"
          transition={{
            delay: i * 0.2,
            duration: 3 + Math.random() * 2
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          //@ts-ignore
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={textVariants}
            className="text-4xl md:text-6xl font-bold mb-6 perspective-1000"
          >
            {titleText.split('').map((char, index) => (
              <motion.span
                key={index}
          //@ts-ignore
                variants={letterVariants}
                className="inline-block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
                whileHover={{
                  scale: 1.2,
                  rotateY: 15,
                  color: "#06b6d4",
                  transition: { duration: 0.2 }
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.h2>
          
          <motion.p 
            className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            A comprehensive overview of the technologies and tools I work with to bring ideas to life.
          </motion.p>

          {/* Animated underline */}
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mt-8 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid lg:grid-cols-2 gap-8"
        >
          {SkillsInfo.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
          //@ts-ignore
              variants={categoryVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredCategory(category.title)}
              onHoverEnd={() => setHoveredCategory(null)}
              className="bg-gradient-to-br from-gray-800/40 via-gray-800/30 to-gray-900/40 backdrop-blur-lg border border-gray-600/30 rounded-3xl p-8 relative overflow-hidden"
              style={{
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Animated background glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-purple-500/5 rounded-3xl"
                animate={{
                  opacity: hoveredCategory === category.title ? 1 : 0,
                  scale: hoveredCategory === category.title ? 1.05 : 1,
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Category title with enhanced animation */}
              <motion.h3 
                className="text-2xl md:text-3xl font-bold text-center mb-10 relative z-10"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {category.title}
                </span>
                
                {/* Animated underline for category */}
                <motion.div
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400"
                  initial={{ width: 0 }}
                  whileInView={{ width: "60%" }}
                  transition={{ delay: categoryIndex * 0.2 + 0.5, duration: 0.6 }}
                />
              </motion.h3>

              {/* Skills grid with enhanced animations */}
              <motion.div 
                className="grid grid-cols-2 sm:grid-cols-3 gap-6"
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: categoryIndex * 0.2
                    }
                  }
                }}
              >
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
          //@ts-ignore
                    variants={skillVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onTap={() => setSelectedSkill(selectedSkill === skill.name ? null : skill.name)}
                    className="flex flex-col items-center p-5 bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-2xl border border-gray-600/30 cursor-pointer relative overflow-hidden backdrop-blur-sm"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Skill selection indicator */}
                    <AnimatePresence>
                      {selectedSkill === skill.name && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-2xl"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </AnimatePresence>

                    {/* Animated icon container */}
                    <motion.div 
                      className="w-16 h-16 mb-4 rounded-2xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center relative"
                      whileHover={{
                        rotateY: 180,
                        transition: { duration: 0.6 }
                      }}
                    >
                      <motion.img
                        src={skill.logo}
                        alt={skill.name}
                        className="w-10 h-10 object-contain filter drop-shadow-lg"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `data:image/svg+xml,${encodeURIComponent(
                            `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><rect width="40" height="40" fill="#3b82f6" rx="8"/><text x="20" y="26" text-anchor="middle" fill="white" font-size="16" font-weight="bold">${skill.name.charAt(0)}</text></svg>`
                          )}`;
                        }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      />
                      
                      {/* Rotating border */}
                      <motion.div
                        className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-cyan-400 to-blue-400 rounded-2xl"
                        style={{ 
                          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                          maskComposite: 'exclude'
                        }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.div>

                    {/* Skill name with typewriter effect */}
                    <motion.span 
                      className="text-gray-200 text-sm font-semibold text-center relative z-10"
                      whileHover={{ 
                        scale: 1.1,
                        color: "#06b6d4",
                        transition: { duration: 0.2 }
                      }}
                    >
                      {skill.name}
                    </motion.span>

                    {/* Hover glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-blue-400/10 to-purple-400/10 rounded-2xl opacity-0"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating action indicator */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <motion.p
            className="text-gray-400 text-sm"
            animate={{
              y: [0, -10, 0],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Click on skills to explore • Hover for interactive effects
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;