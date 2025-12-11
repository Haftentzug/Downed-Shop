'use client'

import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            Premium Digital
            <span className="text-brand block mt-2">Marketplace</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 mb-12 leading-relaxed">
            Secure transactions. Instant delivery. Professional service.
          </p>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">256-bit</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Encryption</div>
            </div>
            <div className="text-center border-x border-[var(--border)]">
              <div className="text-3xl font-bold text-white mb-1">&lt;60s</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
