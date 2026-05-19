'use client'

import { motion } from 'framer-motion'
import { FaRocket, FaArrowRight } from 'react-icons/fa'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
    <section id="home" className="relative min-h-screen pt-20 overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={itemVariants} className="inline-block">
              <div className="glass px-4 py-2 rounded-full text-blue-400 text-sm font-medium">
                Welcome to CodeLearn 🎓
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold leading-tight"
            >
              Learn Coding From <span className="gradient-text">Beginner to Pro</span> 🚀
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-400 leading-relaxed max-w-xl"
            >
              Master coding with live classes, real projects, and expert mentorship. Start your journey to becoming a professional developer today.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="gradient-btn px-8 py-4 text-white rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                Start Learning <FaRocket size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-blue-500/50 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-500/10 transition-all"
              >
                Explore Courses <FaArrowRight size={20} />
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex gap-8 pt-8 border-t border-blue-500/20"
            >
              <div>
                <p className="text-3xl font-bold gradient-text">50K+</p>
                <p className="text-gray-400">Students Learning</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">100+</p>
                <p className="text-gray-400">Expert Mentors</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">200+</p>
                <p className="text-gray-400">Courses Available</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-96 md:h-full flex items-center justify-center"
          >
            <div className="relative w-full h-full">
              {/* Animated Code Block */}
              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="glass rounded-xl p-6 absolute top-0 right-0 w-72 border border-blue-500/30"
              >
                <div className="space-y-2 font-mono text-sm">
                  <p className="text-green-400">{'// Learn to code'}</p>
                  <p className="text-blue-400">
                    <span className="text-purple-400">const</span> developer = <span className="text-yellow-400">&quot;you&quot;</span>
                  </p>
                  <p className="text-blue-400">
                    developer.<span className="text-yellow-400">learn</span>()
                  </p>
                </div>
              </motion.div>

              {/* Floating Icon */}
              <motion.div
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute bottom-20 left-10 w-20 h-20 glass rounded-lg flex items-center justify-center border border-purple-500/30"
              >
                <FaRocket size={40} className="text-purple-400" />
              </motion.div>

              {/* Gradient Circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, linear: true }}
                className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-blue-600/20 to-purple-600/20"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
