import { categories } from '../data/siteContent.js'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

function TiltCard({ src }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 })
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 })

  function onMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    x.set(clientX - left - width / 2)
    y.set(clientY - top - height / 2)
  }

  function onMouseLeave() {
    x.set(0)
    y.set(0)
  }

  const rotateX = useTransform(mouseY, [-300, 300], [15, -15])
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15])

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative h-64 w-full cursor-pointer rounded-xl bg-slate-800 shadow-xl"
      whileHover={{ scale: 1.02 }}
    >
      <div
        style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
        className="absolute inset-4 overflow-hidden rounded-lg shadow-inner"
      >
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div
        className="absolute inset-0 rounded-xl ring-1 ring-white/10"
        style={{ transform: "translateZ(75px)" }}
      />
    </motion.div>
  )
}

function PortfolioCategorySection({ category, index }) {
  return (
    <section
      id={index === 0 ? 'work' : undefined}
      aria-labelledby={`${category.id}-heading`}
      className="bg-slate-950 py-20 px-4 text-slate-50 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.4em] font-bold text-orange-500 mb-2">
              category
            </p>
            <h3
              id={`${category.id}-heading`}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              {category.title}
            </h3>
          </div>
          {category.subtitle && (
            <p className="max-w-md text-sm text-slate-400 md:text-right leading-relaxed">
              {category.subtitle}
            </p>
          )}
        </motion.div>
        {category.images && category.images.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.images.map((src, i) => (
              <TiltCard key={src + i} src={src} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function PortfolioStream() {
  return (
    <div>
      {categories.map((category, index) => (
        <PortfolioCategorySection key={category.id} category={category} index={index} />
      ))}
    </div>
  )
}

export default PortfolioStream
