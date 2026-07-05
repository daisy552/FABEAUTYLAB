import Image from 'next/image'

export function AboutSection() {
  return (
    <section id="about" className="bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-14 md:py-24">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-border/60 shadow-lg shadow-primary/5">
          <Image
            src="/gallery/studio.jpeg"
            alt="The calm, softly lit treatment room at Fa Beauty Lab"
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
          />
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Our Story
          </span>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
            A little studio with a whole lot of heart
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Fa Beauty Lab is a boutique beauty studio built on the belief that
            self-care should feel like a treat, not a chore. From fluttery lash
            sets to perfectly shaped brows and gorgeous hair, every service is
            tailored to you and delivered in a calm, welcoming space.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            {
              "Whether you're getting ready for a special moment or simply treating yourself, our goal is for you to leave feeling like the most radiant version of you. This is placeholder copy — swap in your own story anytime."
            }
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {[
              { value: '500+', label: 'Happy Clients' },
              { value: '3', label: 'Signature Services' },
              { value: '5★', label: 'Average Rating' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-secondary/60 px-3 py-4 text-center"
              >
                <dt className="font-serif text-2xl font-semibold text-primary md:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs font-medium text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
