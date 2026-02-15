import { Moon } from "lucide-react"

export function AboutSection() {
  return (
    <section id="nosotros" className="bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div>
            <div className="mb-3 inline-flex items-center gap-2">
              <Moon className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                Quienes somos
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Nacimos para revolucionar el cuidado bucodental nocturno
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                MoonSmile nacio de una pregunta sencilla: si nuestro cuerpo se
                regenera por la noche, por que no aprovechar esas horas para
                cuidar nuestra sonrisa? Nuestro equipo de odontologos, quimicos
                y disenadores trabaja desde Espana para crear productos que
                actuan mientras duermes.
              </p>
              <p>
                Cada formula ha sido testada clinicamente y aprobada por
                profesionales de la salud bucodental especializados en
                tratamientos nocturnos. Utilizamos tecnologia de liberacion
                lenta para que los principios activos trabajen durante tus 8
                horas de descanso.
              </p>
              <p>
                Creemos en la transparencia total: sabemos lo que pones en tu
                boca, y tu tambien deberias. Por eso cada ingrediente esta
                detallado y respaldado por estudios clinicos independientes.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: "8h", label: "Proteccion continua" },
              { value: "4.9/5", label: "Valoracion media" },
              { value: "99,9%", label: "Eficacia antibacteriana" },
              { value: "24-48h", label: "Entrega rapida" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-border bg-background p-8 text-center"
              >
                <span className="font-display text-3xl font-bold text-primary lg:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-2 text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
