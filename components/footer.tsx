import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <Image
              src="/images/logo.png"
              alt="MoonSmile"
              width={150}
              height={42}
              className="h-9 w-auto"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Cuidado bucodental nocturno premium. Porque tu sonrisa se cuida
              mejor mientras duermes.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/40">
              Productos
            </h4>
            <nav className="mt-4 flex flex-col gap-3">
              <a href="#productos" className="text-sm text-muted-foreground transition-colors hover:text-primary">Pasta Dental Nocturna</a>
              <a href="#productos" className="text-sm text-muted-foreground transition-colors hover:text-primary">Colutorio de Noche</a>
              <a href="#productos" className="text-sm text-muted-foreground transition-colors hover:text-primary">Gel Protector Nocturno</a>
              <a href="#productos" className="text-sm text-muted-foreground transition-colors hover:text-primary">Cepillo Dental</a>
              <a href="#pack" className="text-sm text-muted-foreground transition-colors hover:text-primary">Pack Nocturno</a>
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/40">
              Empresa
            </h4>
            <nav className="mt-4 flex flex-col gap-3">
              <a href="#nosotros" className="text-sm text-muted-foreground transition-colors hover:text-primary">Quienes somos</a>
              <a href="#contacto" className="text-sm text-muted-foreground transition-colors hover:text-primary">Contacto</a>
              <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">Politica de privacidad</a>
              <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">Terminos y condiciones</a>
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            {"© 2026 MoonSmile. Todos los derechos reservados."}
          </p>
        </div>
      </div>
    </footer>
  )
}
