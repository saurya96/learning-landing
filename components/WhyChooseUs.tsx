'use client'

import { motion } from 'framer-motion'
import {
  FaBook,
  FaRocket,
  FaUsers,
  FaInfinity,
} from 'react-icons/fa6'

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: FaBook,
      title: 'Beginner Friendly',
      description: 'Start from scratch with zero coding experience. Our curriculum is designed for absolute beginners.',
    },
    {
      icon: FaRocket,
      title: 'Real-world Projects',
      description: 'Build projects that matter. Create a portfolio that impresses recruiters and employers.',
    },
    {
      icon: FaUsers,
      title: 'Industry Mentors',
      description: 'Learn from professionals working at top tech companies with decades of combined experience.',
    },
    {
      icon: FaInfinity,
      title: 'Lifetime Access',
      description: 'Get lifetime access to course materials, updates, and community support forever.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="about" className="relative py-20">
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
            Why <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            We are committed to your success with industry-leading education
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="glass card-hover p-8 rounded-xl border border-blue-500/10"
              >
                <div className="flex gap-6">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 gradient-btn rounded-lg flex items-center justify-center flex-shrink-0"
                  >
                    <Icon size={32} className="text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 glass p-12 rounded-xl border border-blue-500/10 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">
            Join <span className="gradient-text">50,000+ Students</span> Learning with Us
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-3xl mx-auto">
            From complete beginners to career switchers, thousands of students have successfully launched their coding careers. Our proven methodology has a 95% success rate in helping students land their first tech job.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="gradient-btn px-8 py-4 text-white rounded-lg font-semibold"
          >
            Start Your Journey Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
