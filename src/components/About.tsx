import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Cpu } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'Proficient in MERN stack with expertise in modern frameworks and libraries',
    },
    {
      icon: Database,
      title: 'Database Design',
      description: 'Experience with SQL and NoSQL databases including PostgreSQL, MySQL, and MongoDB',
    },
    {
      icon: Globe,
      title: 'Web Technologies',
      description: 'Skilled in responsive design, REST APIs, and modern web development practices',
    },
    {
      icon: Cpu,
      title: 'Problem Solving',
      description: '250+ LeetCode problems solved with strong algorithmic thinking',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Passionate Computer Science student at Graphic Era University with a strong foundation in 
            full-stack development and a drive for creating innovative solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm currently pursuing my B.Tech in Computer Science and Engineering at Graphic Era University, 
              maintaining an impressive 8.60 CGPA. My journey in technology began with a curiosity about 
              how things work, which evolved into a passion for building innovative web applications.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              With strong foundations in Data Structures, Algorithms, and full-stack development, I enjoy 
              tackling complex problems and turning ideas into reality. I've completed multiple projects 
              using modern technologies and continue to expand my skillset through continuous learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-2xl p-8 backdrop-blur-sm border border-gray-700"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Current CGPA</span>
                <span className="text-indigo-400 font-semibold">8.6 0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Projects Completed</span>
                <span className="text-purple-400 font-semibold">5+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">LeetCode Problems</span>
                <span className="text-cyan-400 font-semibold">250+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Technologies Used</span>
                <span className="text-pink-400 font-semibold">20+</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center hover:border-indigo-500/50 transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg mb-4"
              >
                <highlight.icon className="w-6 h-6 text-white" />
              </motion.div>
              <h4 className="text-lg font-semibold text-white mb-2">{highlight.title}</h4>
              <p className="text-gray-400 text-sm">{highlight.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;