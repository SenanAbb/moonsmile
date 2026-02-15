import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-background pt-20">
      {/* Decorative elements - subtle blue shapes */}
      <div className="pointer-events-none absolute inset-0">
        {/* Large crescent moon shape - top right */}
        <svg
          className="absolute -right-16 -top-16 h-[420px] w-[420px] text-primary/[0.04]"
          viewBox="0 0 200 200"
          fill="currentColor"
        >
          <path d="M100 0a100 100 0 110 200 80 80 0 010-200z" />
        </svg>

        {/* Small crescent - left */}
        <svg
          className="absolute left-[5%] top-[60%] h-20 w-20 text-primary/[0.06]"
          viewBox="0 0 200 200"
          fill="currentColor"
        >
          <path d="M100 0a100 100 0 110 200 80 80 0 010-200z" />
        </svg>

        {/* Scattered small dots to evoke stars */}
        <div className="absolute left-[12%] top-[18%] h-1.5 w-1.5 rounded-full bg-primary/10" />
        <div className="absolute left-[22%] top-[72%] h-1 w-1 rounded-full bg-primary/[0.08]" />
        <div className="absolute right-[28%] top-[14%] h-1.5 w-1.5 rounded-full bg-primary/10" />
        <div className="absolute right-[10%] top-[65%] h-2 w-2 rounded-full bg-primary/[0.06]" />
        <div className="absolute left-[45%] top-[82%] h-1 w-1 rounded-full bg-primary/10" />
        <div className="absolute right-[45%] top-[8%] h-1 w-1 rounded-full bg-primary/[0.08]" />

        {/* Soft radial gradient for depth */}
        <div className="absolute -bottom-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/[0.03] blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 lg:flex-row lg:gap-20">
        {/* Copy */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          {/* Pill badge */}
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-primary/15 bg-primary/[0.06] px-5 py-2">
            <svg className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
            </svg>
            <span className="text-xs font-semibold tracking-wide uppercase text-primary">
              Cuidado nocturno bucodental
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            Tu sonrisa se cuida{" "}
            <span className="relative inline-block text-primary">
              mientras duermes
              {/* Underline accent */}
              <svg
                className="absolute -bottom-2 left-0 w-full text-primary/30"
                viewBox="0 0 200 8"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M1 5.5Q50 1 100 4.5T199 3"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            MoonSmile es la primera gama de higiene bucodental formulada para
            actuar durante la noche. Mientras descansas, nuestros productos
            protegen, reparan y fortalecen tu sonrisa.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#pack"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:shadow-xl hover:shadow-primary/20 sm:w-auto"
            >
              Ver Pack Completo
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a
              href="#productos"
              className="w-full rounded-full border border-border px-8 py-4 text-center text-base font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-primary/[0.04] sm:w-auto"
            >
              Explorar productos
            </a>
          </div>

          {/* Trust row */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:justify-start">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <svg className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
              </svg>
              Accion nocturna 8h
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              Clinicamente testado
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0H21M3.375 14.25h.375m0 0a2.625 2.625 0 015.25 0m-5.625 0H2.25m11.25 0h4.875M8.25 14.25a2.625 2.625 0 015.25 0m-5.25 0h5.25m0 0v-.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v.375" />
              </svg>
              Envio gratuito
            </div>
          </div>
        </div>

        {/* Hero visual - creative composition */}
        <div className="relative flex-1">
          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
            {/* Background circle */}
            <div className="absolute inset-4 rounded-full bg-primary/[0.05]" />
            <div className="absolute inset-10 rounded-full bg-primary/[0.04]" />

            {/* Main product image */}
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image
                src="/images/hero.jpg"
                alt="Productos MoonSmile para cuidado bucodental nocturno"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Floating card - bottom left */}
            <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card p-4 shadow-xl lg:-left-10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                  <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">8h de proteccion</p>
                  <p className="text-xs text-muted-foreground">Mientras duermes</p>
                </div>
              </div>
            </div>

            {/* Floating card - top right */}
            <div className="absolute -right-2 -top-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl lg:-right-8">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="h-3.5 w-3.5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs font-bold text-foreground">4.9/5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
