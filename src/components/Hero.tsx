import { motion } from 'framer-motion'
import HeroCanvas from './HeroCanvas'
import CTA from './CTA'

const LINE_ONE = ['APRENDE', 'LO', 'ÚLTIMO', 'EN', 'IA', 'Y', 'TECNOLOGÍA']
const LINE_TWO = ['CON', 'CLASES', 'ONLINE', 'EN', 'VIVO']

const wordVariants = {
  hidden: { opacity: 0, y: '0.5em' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 + i * 0.045, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pt-12"
    >
      {/* Left: copy */}
      <div className="relative z-10 text-center lg:text-left">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-card px-3.5 py-1.5 text-[13px] font-bold text-ink2 shadow-sm"
        >
          <span className="h-2 w-2 rounded-full bg-brand" />
          Nº1 en formación tech en LATAM
        </motion.span>

        <h1
          id="hero-heading"
          className="font-display text-[clamp(2.6rem,8vw,5.3rem)] uppercase leading-[0.92] tracking-tight text-ink"
        >
          <span className="block">
            {LINE_ONE.map((w, i) => (
              <motion.span
                key={`a-${i}`}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="mr-[0.22em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block">
            {LINE_TWO.map((w, i) => {
              const isVivo = w === 'EN' || w === 'VIVO'
              return (
                <motion.span
                  key={`b-${i}`}
                  custom={LINE_ONE.length + i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  className={`mr-[0.22em] inline-block ${
                    isVivo ? 'relative text-brand' : ''
                  }`}
                >
                  {w}
                  {w === 'VIVO' && <Swoosh />}
                </motion.span>
              )
            })}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.55 }}
          className="mx-auto mt-7 max-w-xl text-[16px] leading-relaxed text-ink2/80 sm:text-[17px] lg:mx-0"
        >
          Clases en vivo con expertos de la industria, proyectos prácticos, tutor
          IA integrado y una comunidad que te acompaña para crecer
          profesionalmente.
        </motion.p>

        <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
          <CTA />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            className="text-[15px] font-bold text-ink2"
          >
            🔥 ¡Probá 2 clases gratis!
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 text-[13.5px] font-medium uppercase tracking-wide text-ink2/55"
        >
          Únete a los miles de graduados que hoy trabajan en empresas líderes
        </motion.p>
      </div>

      {/* Right: WebGL panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative order-first h-[340px] w-full sm:h-[440px] lg:order-last lg:h-[560px]"
      >
        {/* Deep rounded panel for contrast on cream */}
        <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-panel shadow-[0_40px_80px_-30px_rgba(38,7,0,0.55)] ring-1 ring-ink/10">
          {/* Warm radial glow behind the 3D */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255,92,45,0.45) 0%, rgba(255,92,45,0.10) 45%, transparent 70%)',
            }}
          />
          <HeroCanvas />
        </div>
        {/* Floating badge */}
        <div className="absolute -bottom-4 -left-3 hidden rounded-2xl bg-card px-4 py-3 shadow-xl ring-1 ring-ink/10 sm:block lg:-left-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink2/55">
            Tutor IA integrado
          </p>
          <p className="text-[15px] font-extrabold text-ink">Disponible 24/7</p>
        </div>
      </motion.div>
    </section>
  )
}

/** Hand-drawn orange underline that draws itself on. */
function Swoosh() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 28"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-3 left-0 h-[0.45em] w-full"
    >
      <motion.path
        d="M4 16 C 50 6, 110 26, 160 12 S 220 8, 236 16"
        fill="none"
        stroke="#FF5C2D"
        strokeWidth="7"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.95, duration: 0.7, ease: 'easeInOut' }}
      />
    </svg>
  )
}
