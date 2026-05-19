'use client'

import { motion } from 'framer-motion'
import { FaArrowRight, FaCircleCheck } from 'react-icons/fa6'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <section className="relative py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-2xl p-12 md:p-16 border border-blue-500/20 relative overflow-hidden"
        >
          {/* Background Gradient */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
              Stay Updated with <span className="gradient-text">Latest Courses</span>
            </h2>

            <p className="text-gray-400 text-center mb-8 text-lg max-w-2xl mx-auto">
              Get notified about new courses, exclusive tips, and special offers. Join 50K+ subscribers learning with us.
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 bg-white/10 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/60 transition-all"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-4 gradient-btn text-white rounded-lg font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
              >
                {subscribed ? (
                  <>
                    <FaCircleCheck size={20} />
                    Subscribed!
                  </>
                ) : (
                  <>
                    Subscribe
                    <FaArrowRight size={20} />
                  </>
                )}
              </motion.button>
            </form>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={subscribed ? { opacity: 1 } : { opacity: 0 }}
              className="mt-6 text-center text-green-400"
            >
              {subscribed && 'Thank you for subscribing! Check your email.'}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
