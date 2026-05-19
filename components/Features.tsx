'use client'

import { motion } from 'framer-motion'
import {
  FaVideo,
  FaAward,
  FaCode,
  FaChalkboardUser,
  FaBuilding,
  FaBriefcase,
} from 'react-icons/fa6'

export default function Features() {
  const features = [
    {
      icon: FaVideo,
      title: 'Live Classes',
      description: 'Interactive live sessions with expert instructors twice a week',
    },
    {
      icon: FaAward,
      title: 'Certificates',
      description: 'Earn recognized certificates upon course completion',
    },
    {
      icon: FaCode,
      title: 'Coding Practice',
      description: 'Hands-on coding challenges and exercises to master concepts',
    },
    {
      icon: FaChalkboardUser,
      title: 'Expert Mentors',
      description: 'Get guidance from industry professionals with years of experience',
    },
    {
      icon: FaBuilding,
      title: 'Real Projects',
      description: 'Build portfolio-worthy projects that employers love',
    },
    {
      icon: FaBriefcase,
      title: 'Job Preparation',
      description: 'Interview prep and job placement assistance included',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="features" className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Platform <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to succeed in your coding journey
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="glass card-hover p-8 rounded-xl border border-blue-500/10"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-14 h-14 gradient-btn rounded-lg flex items-center justify-center mb-6"
                >
                  <Icon size={28} className="text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
