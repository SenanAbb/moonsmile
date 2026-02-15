import { Moon, Shield, FlaskConical, Truck } from "lucide-react"

const benefits = [
  {
    icon: Moon,
    title: "Accion nocturna 8h",
    description:
      "Nuestras formulas de liberacion lenta trabajan durante toda la noche, aprovechando las 8 horas de descanso para una proteccion y reparacion maxima.",
  },
  {
    icon: FlaskConical,
    title: "Formulacion cientifica",
    description:
      "Desarrollados junto a odontologos e investigadores especializados en regeneracion nocturna para garantizar la maxima eficacia mientras duermes.",
  },
  {
    icon: Shield,
    title: "Proteccion integral",
    description:
      "Nuestra gama cubre todas las necesidades nocturnas: prevencion de caries, fortalecimiento del esmalte, frescor matutino y cuidado de encias.",
  },
  {
    icon: Truck,
    title: "Envio gratuito",
    description:
      "Recibe tu pedido en casa sin gastos de envio en toda la Peninsula. Entrega en 24-48 horas laborables.",
  },
]

export function BenefitsSection() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <Moon className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Por que elegirnos
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            La noche es el mejor momento para cuidar tu sonrisa
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group rounded-2xl border border-border bg-card p-8 transition-all hover:shadow-lg hover:border-primary/20"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <benefit.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-6 font-display text-lg font-bold text-foreground">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
