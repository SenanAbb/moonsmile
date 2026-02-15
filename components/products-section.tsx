import Image from "next/image"
import { ShoppingCart, Moon } from "lucide-react"

const products = [
  {
    name: "Pasta Dental Nocturna",
    slug: "pasta-dental",
    price: "8,95",
    image: "/images/toothpaste.jpg",
    description:
      "Formula de liberacion lenta con fluor activo y agentes reparadores del esmalte. Actua durante las 8 horas de sueno para una proteccion completa hasta el amanecer.",
    features: ["Liberacion lenta 8h", "Reparacion del esmalte", "Proteccion anticaries nocturna"],
  },
  {
    name: "Colutorio de Noche",
    slug: "colutorio",
    price: "10,50",
    image: "/images/mouthwash.jpg",
    description:
      "Enjuague bucal de accion prolongada con formula antibacteriana que trabaja toda la noche. Elimina el 99,9% de las bacterias y mantiene tu boca protegida mientras duermes.",
    features: ["Accion nocturna 8h", "Antibacteriano 99,9%", "Sin alcohol"],
  },
  {
    name: "Gel Protector Nocturno",
    slug: "gel-protector",
    price: "12,90",
    image: "/images/gel.jpg",
    description:
      "Gel de aplicacion antes de dormir que crea una barrera protectora invisible sobre el esmalte. Previene la erosion y la sensibilidad mientras descansas.",
    features: ["Barrera nocturna", "Dientes sensibles", "Aplicar antes de dormir"],
  },
  {
    name: "Cepillo Dental MoonSmile",
    slug: "cepillo-dental",
    price: "6,50",
    image: "/images/toothbrush.jpg",
    description:
      "Cepillo ergonomico con filamentos ultrafinos de punta redondeada, disenado para la rutina nocturna. Limpieza profunda y suave que prepara tu boca para el descanso.",
    features: ["Filamentos ultrafinos", "Mango ergonomico", "Diseno nocturno"],
  },
]

export function ProductsSection() {
  return (
    <section id="productos" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2">
            <Moon className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold uppercase tracking-widest text-primary">
              Nuestros productos
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Tu rutina nocturna completa
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Cada producto MoonSmile esta formulado para actuar durante la noche,
            cuando tu cuerpo se regenera y tus dientes son mas receptivos al
            tratamiento.
          </p>
        </div>

        {/* Product grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.slug}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-xl hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-secondary">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="mt-4 flex flex-col gap-1.5">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="font-display text-2xl font-bold text-foreground">
                    {product.price}
                    <span className="text-sm font-normal text-muted-foreground">{" \u20AC"}</span>
                  </span>
                  <button className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md">
                    <ShoppingCart className="h-4 w-4" />
                    <span className="sr-only sm:not-sr-only">Comprar</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
