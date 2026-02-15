import { Star, Moon } from "lucide-react"

const testimonials = [
  {
    name: "Maria Garcia",
    role: "Clienta verificada",
    rating: 5,
    text: "Me cepillo con MoonSmile antes de dormir y al despertar noto la boca increiblemente limpia. Tres meses despues, mis dientes estan mas blancos y mis encias mucho mas sanas.",
  },
  {
    name: "Carlos Fernandez",
    role: "Cliente verificado",
    rating: 5,
    text: "El gel protector nocturno es una maravilla para mis dientes sensibles. Desde que lo uso antes de dormir, he dejado de despertar con molestias. Una rutina que realmente funciona.",
  },
  {
    name: "Laura Martinez",
    role: "Clienta verificada",
    rating: 5,
    text: "La idea de que los productos trabajen mientras duermo me encanto. El colutorio de noche deja un frescor suave que se mantiene hasta la manana, sin esa sensacion de ardor.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <Moon className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Opiniones
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Lo que dicen quienes duermen con MoonSmile
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-8"
            >
              {/* Stars */}
              <div className="flex gap-1" aria-label={`${t.rating} de 5 estrellas`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-primary"
                    fill="currentColor"
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                {`"${t.text}"`}
              </blockquote>

              <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
