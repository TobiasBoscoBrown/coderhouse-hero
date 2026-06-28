import Logo from './Logo'

const ITEMS = ['Cursos', 'Carreras', 'Diplomaturas', 'Empresas']

export default function Nav() {
  return (
    <nav
      aria-label="Principal"
      className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6"
    >
      <Logo />
      <ul className="hidden items-center gap-8 md:flex">
        {ITEMS.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-[15px] font-semibold text-ink2 transition-colors hover:text-brand"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <a
          href="#"
          className="hidden text-[15px] font-semibold text-ink2 transition-colors hover:text-brand sm:inline"
        >
          Ingresar
        </a>
        <a
          href="#"
          className="rounded-full border-2 border-ink px-4 py-1.5 text-[14px] font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
        >
          Registrarme
        </a>
      </div>
    </nav>
  )
}
