'use client'

import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa6'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Frontend Developer at Google',
      avatar: '👩‍💻',
      content:
        'CodeLearn transformed my career! I went from complete beginner to landing a job at Google in 6 months. The mentors are incredibly supportive.',
      rating: 5,
    },
    {
      name: 'Raj Patel',
      role: 'Full Stack Developer at Microsoft',
      avatar: '👨‍💻',
      content:
        'The real projects we built during the course became my portfolio. This is what got me hired at Microsoft. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Backend Developer at Amazon',
      avatar: '👩‍🔬',
      content:
        'Best investment I made in my career. The DSA course alone helped me crack 5 interview offers. Live classes were amazing.',
      rating: 5,
    },
    {
      name: 'Alex Thompson',
      role: 'Full Stack Developer at Startup',
      avatar: '👨‍🎓',
      content:
        'I was stuck as a beginner for months until I joined CodeLearn. The structured learning and expert guidance changed everything!',
      rating: 5,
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
    <section className="relative py-20">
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
            Student <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Hear from students who have transformed their careers with CodeLearn
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="glass card-hover p-8 rounded-xl border border-blue-500/10"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} size={18} className="text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-blue-500/10">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-2xl flex-shrink-0"
                >
                  {testimonial.avatar}
                </motion.div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
