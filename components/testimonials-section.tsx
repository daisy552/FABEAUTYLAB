import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'My lashes have never looked this good. So natural but full — I got compliments all week. The studio is calm and spotless too!',
    name: 'Amara N.',
    service: 'Volume Lashes',
  },
  {
    quote:
      'Brow lamination completely changed my face. She really listens to what you want and makes you feel so comfortable.',
    name: 'Grace K.',
    service: 'Brow Lamination',
  },
  {
    quote:
      'Booked for a special event and left feeling like a whole new woman. Professional, warm, and so talented. Highly recommend!',
    name: 'Sanyu M.',
    service: 'Hair & Lashes',
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Kind Words
        </span>
        <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
          Loved by our clients
        </h2>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="flex flex-col rounded-[1.75rem] border border-border/60 bg-card p-7 shadow-sm"
          >
            <div className="flex gap-0.5 text-accent-foreground">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-muted-foreground">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 border-t border-border/60 pt-4">
              <span className="block font-serif text-lg font-semibold text-foreground">
                {t.name}
              </span>
              <span className="text-sm text-primary">{t.service}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
