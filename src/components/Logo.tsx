/** CODERHOUSE wordmark — the first "O" of HOUSE replaced by a house glyph. */
export default function Logo() {
  return (
    <a
      href="#"
      aria-label="Coderhouse — inicio"
      className="flex items-center gap-1 font-sans text-[22px] font-extrabold tracking-tightest text-ink"
    >
      <span>CODERH</span>
      <span className="inline-flex translate-y-[1px] items-center" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 32 32" className="block">
          <path
            d="M16 5 L28 15 H23.5 V27 H8.5 V15 H4 Z"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>USE</span>
    </a>
  )
}
