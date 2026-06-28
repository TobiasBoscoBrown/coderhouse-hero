import { motion } from 'framer-motion'

export default function CTA() {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.55, duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-[17px] font-extrabold text-white shadow-[0_12px_30px_-8px_rgba(255,92,45,0.6)] transition-shadow hover:shadow-[0_18px_44px_-8px_rgba(255,92,45,0.75)]"
    >
      Inscribirme ahora
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        <path
          d="M5 12h14M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.a>
  )
}
