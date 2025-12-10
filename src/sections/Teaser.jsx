import { motion } from 'framer-motion'

function Teaser() {
  return (
    <section
      aria-label="Scroll teaser"
      className="bg-black py-10 px-4 text-center text-slate-100 flex flex-col items-center justify-center perspective-1000"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotateX: 45 }}
        whileInView={{ scale: 1, opacity: 1, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <p className="text-4xl sm:text-6xl font-black tracking-tighter mb-4 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Still here?
        </p>
        <p className="text-lg sm:text-xl text-slate-400 font-light">
          I know you are excited to see my works.
        </p>
      </motion.div>
    </section>
  )
}

export default Teaser
