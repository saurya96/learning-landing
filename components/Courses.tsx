'use client'

import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa6'

export default function Courses() {
  const courses = [
    {
      title: 'Web Development',
      image: '🌐',
      rating: 4.9,
      students: '12K+',
      duration: '8 weeks',
      price: '$99',
    },
    {
      title: 'JavaScript Mastery',
      image: '⚡',
      rating: 4.8,
      students: '18K+',
      duration: '6 weeks',
      price: '$79',
    },
    {
      title: 'React.js Fundamentals',
      image: '⚛️',
      rating: 4.9,
      students: '15K+',
      duration: '7 weeks',
      price: '$89',
    },
    {
      title: 'Python Programming',
      image: '🐍',
      rating: 4.7,
      students: '20K+',
      duration: '10 weeks',
      price: '$85',
    },
    {
      title: 'Data Structures & Algorithms',
      image: '🔗',
      rating: 4.8,
      students: '10K+',
      duration: '12 weeks',
      price: '$99',
    },
    {
      title: 'Full Stack Development',
      image: '🚀',
      rating: 4.9,
      students: '8K+',
      duration: '14 weeks',
      price: '$129',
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
    <section id="courses" className="relative py-20">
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
            Popular <span className="gradient-text">Courses</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose from our carefully curated courses designed by industry experts
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {courses.map((course, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="glass card-hover rounded-xl overflow-hidden border border-blue-500/10 group"
            >
              {/* Course Image Section */}
              <div className="relative h-48 bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, linear: true }}
                  className="text-7xl opacity-80"
                >
                  {course.image}
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Course Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold">{course.title}</h3>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        size={16}
                        className={i < Math.floor(course.rating) ? 'text-yellow-400' : 'text-gray-600'}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-sm">{course.rating}</span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-blue-500/10">
                  <div>
                    <p className="text-gray-400 text-sm">Students</p>
                    <p className="text-lg font-semibold">{course.students}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Duration</p>
                    <p className="text-lg font-semibold">{course.duration}</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold gradient-text">{course.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 gradient-btn text-white rounded-lg font-semibold text-sm"
                  >
                    Enroll Now
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
