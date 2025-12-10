import { contact, profile } from '../data/siteContent.js'


import { motion } from 'framer-motion'

function ContactThankYou() {
  return (
    <section
      id="contact"
      className="relative bg-black py-24 px-4 text-slate-50 border-t border-white/10 flex items-center justify-center overflow-hidden perspective-1000"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_#f97316_0%,_transparent_60%)] opacity-20" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
        whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative z-10 mx-auto max-w-3xl text-center space-y-8"
      >
        <motion.p
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm uppercase tracking-[0.4em] text-orange-500 font-bold"
        >
          That&apos;s all for now
        </motion.p>

        <motion.h2
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="text-6xl sm:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500"
        >
          Thank You!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg sm:text-xl text-slate-300 font-light max-w-xl mx-auto"
        >
          {contact.cta} Let&apos;s collaborate to create something memorable.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-4 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors"
        >
          <p className="text-2xl font-bold text-white">{profile.name}</p>
          <div className="flex flex-col sm:flex-row gap-6 text-base text-slate-300">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-orange-400 transition-colors group">
              <span className="group-hover:scale-110 transition-transform">✉️</span> {contact.email}
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a href={`tel:${contact.phone}`} className="flex items-center gap-2 hover:text-orange-400 transition-colors group">
              <span className="group-hover:scale-110 transition-transform">📞</span> {contact.phone}
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default ContactThankYou
