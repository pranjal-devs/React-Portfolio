import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Award as AwardIcon } from 'lucide-react';
import { Achievements as AchievementsData } from '../data/portfolioData';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Achievements & Certifications
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Recognition and certifications that showcase my commitment to continuous learning and excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AchievementsData.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -5, 
                rotateX: 5,
                boxShadow: "0 20px 40px rgba(251, 191, 36, 0.1)" 
              }}
              className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-yellow-400/50 transition-all duration-300 group"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-yellow-400/20 to-orange-400/20 border border-yellow-400/30 flex items-center justify-center overflow-hidden">
                    {achievement.img ? (
                      <img
                        src={achievement.img}
                        alt={achievement.company}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Trophy className="w-8 h-8 text-yellow-400" />
                    )}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors duration-300">
                    {achievement.company}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {achievement.desc}
                  </p>

                  {(achievement.role || achievement.date) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {achievement.role && (
                        <span className="inline-flex items-center px-2 py-1 bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 rounded-md text-xs">
                          <AwardIcon size={12} className="mr-1" />
                          {achievement.role}
                        </span>
                      )}
                      {achievement.date && (
                        <span className="inline-flex items-center px-2 py-1 bg-orange-400/10 text-orange-400 border border-orange-400/20 rounded-md text-xs">
                          <Star size={12} className="mr-1" />
                          {achievement.date}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;