import { categories } from '../data/siteContent.js'


import { motion } from 'framer-motion'

function WhatsInside() {
  return (
    <section
      id="inside"
      className="relative bg-gradient-to-b from-black via-slate-900 to-black py-10 px-4 text-slate-50 overflow-hidden perspective-1000"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:items-start relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50, rotateY: 20 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="md:w-1/3"
        >
          <h2 className="text-4xl sm:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600 drop-shadow-lg">
            What&apos;s Inside
          </h2>
          <p className="mt-6 text-base text-slate-300 max-w-xs leading-relaxed font-light">
            A curated selection of logo design, social media visuals, branding, packaging, editorial work, posters, menus,
            and illustrations.
          </p>
        </motion.div>

        <ol className="md:w-2/3 grid gap-4 sm:grid-cols-1">
          {categories.map((category, index) => (
            <motion.li
              key={category.id}
              initial={{ opacity: 0, x: 50, rotateX: -10 }}
              whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, x: 10, color: "#f97316" }}
              className="flex gap-6 items-center p-4 rounded-xl bg-white/5 border border-white/5 hover:border-orange-500/30 hover:bg-white/10 transition-colors cursor-default backdrop-blur-sm"
            >
              <span className="text-4xl font-black text-white/10 w-12 text-right font-mono">0{index + 1}</span>
              <span className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">{category.title}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default WhatsInside
