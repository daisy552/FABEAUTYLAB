import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-2 md:gap-12 md:pb-24 md:pt-16">
        <div className="order-2 md:order-1">
          <h1 className="text-balance font-serif text-4xl font-semibold leading-[1.1] text-foreground sm:text-5xl md:text-6xl">
            Lashes. Hair. Brows.
            <span className="block text-primary">Beauty, elevated.</span>
          </h1>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            Welcome to Fa Beauty Lab — where every detail is designed to make you
            feel confident, cared for, and effortlessly beautiful.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-8 text-base">
              <a href="#booking">Book Now</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-primary/30 bg-transparent px-8 text-base text-foreground hover:bg-secondary"
            >
              <a href="#services">View Services</a>
            </Button>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="absolute -right-3 -top-3 hidden size-24 rounded-full bg-accent/50 blur-2xl md:block" />
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-border/60 shadow-xl shadow-primary/5">
              <Image
                src="/gallery/lash-side.jpeg"
                alt="Close-up of voluminous lash extensions styled at Fa Beauty Lab"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-4 w-36 overflow-hidden rounded-2xl border-4 border-background shadow-lg sm:w-44">
              <div className="relative aspect-square w-full">
                <Image
                  src="/gallery/brows-beforeafter.jpeg"
                  alt="Before and after brow shaping at Fa Beauty Lab"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
