import Image from "next/image"
import { Check, Moon } from "lucide-react"

const included = [
  "Pasta Dental Nocturna MoonSmile (75 ml)",
  "Colutorio de Noche MoonSmile (500 ml)",
  "Gel Protector Nocturno MoonSmile (50 ml)",
  "Cepillo Dental MoonSmile",
  "Neceser de viaje exclusivo",
  "Guia de rutina nocturna bucodental",
]

export function PackSection() {
  return (
    <section id="pack" className="bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-background">
          <div className="grid items-center lg:grid-cols-2">
            {/* Image side */}
            <div className="relative aspect-square lg:aspect-auto lg:h-full">
              <Image
                src="/images/pack.jpg"
                alt="Pack Completo MoonSmile"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Discount badge */}
              <div className="absolute right-6 top-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-center shadow-lg">
                <div>
                  <span className="block text-lg font-bold text-primary-foreground leading-none">-20%</span>
                  <span className="block text-[10px] font-medium text-primary-foreground/80 uppercase">Ahorro</span>
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="flex flex-col justify-center p-8 lg:p-12 xl:p-16">
              <div className="mb-4 inline-flex items-center gap-1.5 self-start rounded-full bg-primary/10 px-4 py-1.5">
                <Moon className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                  Mas vendido
                </span>
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Pack Nocturno Completo
              </h2>

              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Tu rutina nocturna completa en un solo pack con un 20% de
                descuento. Todo lo que necesitas para que tus dientes se
                regeneren y protejan mientras duermes.
              </p>

              {/* Includes list */}
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Pricing */}
              <div className="mt-10 flex items-end gap-4">
                <span className="font-display text-5xl font-bold text-foreground">
                  31,08
                  <span className="text-xl font-normal text-muted-foreground">{" \u20AC"}</span>
                </span>
                <span className="mb-2 text-lg text-muted-foreground line-through">38,85 {"\u20AC"}</span>
              </div>

              <a
                href="#contacto"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-10 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-xl"
              >
                Comprar Pack Nocturno
              </a>

              <p className="mt-4 text-xs text-muted-foreground text-center lg:text-left">
                Envio gratuito en Peninsula. Entrega en 24-48h.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
