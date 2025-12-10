import { profile } from '../data/siteContent.js'
import { motion } from 'framer-motion'

function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-slate-950 px-4 perspective-1000"
    >
      {/* 3D Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#f97316_0%,_transparent_50%)] blur-3xl"
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-orange-500/10"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              scale: Math.random() * 0.5 + 0.5,
              opacity: Math.random() * 0.3 + 0.1
            }}
            animate={{
              y: [null, Math.random() * -100 + "%"],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              width: Math.random() * 100 + 50 + "px",
              height: Math.random() * 100 + 50 + "px",
              filter: "blur(8px)",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-sm sm:text-base uppercase tracking-[0.5em] text-slate-300 font-medium"
        >
          {profile.period}
        </motion.p>

        <div className="relative z-20 flex flex-col items-center">
          <motion.h1
            initial={{ scale: 0.8, opacity: 0, rotateX: 20 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.4 }}
            className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl"
            style={{ textShadow: "0 10px 30px rgba(0,0,0,0.5)" }}
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="relative"
          >
            <span
              className="block text-[clamp(4rem,12vw,8rem)] font-black uppercase tracking-tighter leading-none bg-gradient-to-b from-orange-400 via-orange-600 to-amber-800 text-transparent bg-clip-text"
              style={{ filter: "drop-shadow(0 4px 20px rgba(249, 115, 22, 0.3))" }}
            >
              PORTFOLIO
            </span>
            {/* 3D Floating Elements */}
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -right-8 -top-8 h-16 w-16 rounded-full bg-orange-500/20 blur-xl"
            />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="max-w-2xl text-base sm:text-lg text-slate-400 font-light"
        >
          {profile.role} <span className="mx-2 text-orange-500">•</span> {profile.tagline}
        </motion.p>

        <motion.a
          href="#work"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(249, 115, 22, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-sm font-bold text-slate-950 shadow-xl transition-colors hover:bg-orange-50"
        >
          View My Works
        </motion.a>
      </div>
    </section>
  )
}

export default Hero
