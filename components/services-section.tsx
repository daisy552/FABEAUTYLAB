import Image from 'next/image'
import { Eye, Scissors, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const services = [
  {
    icon: Eye,
    title: 'Lashes',
    image: '/gallery/lash-closeup.jpeg',
    description:
      'Classic, hybrid, and volume lash extensions for a soft, fluttery, or full glam look — customised to your eye shape.',
    price: 'UGX 80,000 – 120,000',
    alt: 'Volume lash extensions applied at Fa Beauty Lab',
  },
  {
    icon: Scissors,
    title: 'Hair',
    image: '/gallery/hair-knotless.jpeg',
    description:
      'Knotless braids, twists, and boho styles with curly ends — protective installs that keep your hair healthy and picture-ready.',
    price: 'from UGX 100,000',
    alt: 'Knotless braids with curled ends styled at Fa Beauty Lab',
  },
  {
    icon: Sparkles,
    title: 'Brows',
    image: '/gallery/brow-lamination.jpeg',
    description:
      'Brow lamination, shaping, and tinting to define your features and frame your face with fuller, groomed brows.',
    price: 'from UGX 50,000',
    alt: 'Brow lamination in progress at Fa Beauty Lab',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          What We Offer
        </span>
        <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
          Services made just for you
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Three signature categories, endless ways to feel your best. Prices are
          starting points — final pricing is confirmed at your consultation.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <article
              key={service.title}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-border/60 bg-card shadow-sm transition-shadow hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={service.image || '/placeholder.svg'}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-primary">
                    {service.price}
                  </span>
                  <Button
                    asChild
                    variant="ghost"
                    className="rounded-full text-sm text-foreground hover:bg-secondary"
                  >
                    <a href="#booking">Book →</a>
                  </Button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
