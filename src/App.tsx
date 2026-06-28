import AnnouncementBar from './components/AnnouncementBar'
import Nav from './components/Nav'
import Hero from './components/Hero'

export default function App() {
  return (
    <div className="grain relative min-h-screen overflow-hidden bg-cream">
      {/* Faint warm radial glow for page depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[600px] w-[600px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,92,45,0.16) 0%, transparent 65%)',
        }}
      />
      <a
        href="#hero-heading"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Saltar al contenido
      </a>

      <header>
        <AnnouncementBar />
        <Nav />
      </header>

      <main>
        <Hero />
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-8 text-center sm:px-6">
        <p className="text-[12.5px] text-ink2/45">
          Diseñado por Tobias Brown · muestra de trabajo para Coderhouse
        </p>
      </footer>
    </div>
  )
}
