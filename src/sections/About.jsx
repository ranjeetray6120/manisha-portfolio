import { about } from '../data/siteContent.js'


import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

function About() {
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

  const rotateX = useTransform(mouseY, [-500, 500], [10, -10])
  const rotateY = useTransform(mouseX, [-500, 500], [-10, 10])

  return (
    <section
      id="about"
      className="relative flex items-center justify-center py-24 px-4 perspective-1000 overflow-hidden"
    >
      {/* Background with 3D depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900 via-amber-900 to-slate-950 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,160,0,0.15),_transparent_70%)] -z-10" />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative mx-auto max-w-4xl rounded-[2rem] bg-white/95 p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-sm"
      >
        {/* 3D Floating Content */}
        <div style={{ transform: "translateZ(30px)" }} className="flex flex-col md:flex-row gap-10 items-center">
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -30, rotateY: -20 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative overflow-hidden rounded-2xl shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent mix-blend-overlay z-10" />
              <img
                src="/Portfolio_page-0002.jpg"
                alt="About Manisha"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </motion.div>
          </div>

          <div className="md:w-2/3">
            <h2 className="mb-8 text-center md:text-left text-4xl font-bold tracking-tight text-slate-900 drop-shadow-sm">
              {about.heading}
            </h2>
            <div className="space-y-6 text-base sm:text-lg leading-relaxed text-slate-700 font-medium">
              {about.paragraphs.map((para, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div
          className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-orange-500/20 blur-2xl"
          style={{ transform: "translateZ(-20px)" }}
        />
        <div
          className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-amber-500/20 blur-2xl"
          style={{ transform: "translateZ(-20px)" }}
        />
      </motion.div>
    </section>
  )
}

export default About
