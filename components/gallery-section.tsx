import Image from 'next/image'

const gallery = [
  { src: '/gallery/brows-beforeafter.jpeg', alt: 'Brow shaping before and after', span: 'md:row-span-2' },
  { src: '/gallery/hair-knotless.jpeg', alt: 'Knotless braids with curled ends' },
  { src: '/gallery/lash-application.jpeg', alt: 'Lash extension application close-up' },
  { src: '/gallery/hair-twists.jpeg', alt: 'Boho twists with curly ends', span: 'md:row-span-2' },
  { src: '/gallery/brow-lashes.jpeg', alt: 'Brow and lash before and after comparison', span: 'md:col-span-2' },
  { src: '/gallery/hair-ginger-curls.jpeg', alt: 'Ginger boho braids with curls' },
  { src: '/gallery/lash-closeup.jpeg', alt: 'Wispy lash extensions close-up' },
  { src: '/gallery/hair-braids-curls.jpeg', alt: 'Half-up braids styled with curls' },
  { src: '/gallery/brow-lamination.jpeg', alt: 'Brow lamination styling in progress' },
  { src: '/gallery/lash-both.jpeg', alt: 'Full volume lash set on both eyes' },
]

export function GallerySection() {
  return (
    <section id="gallery" className="bg-card">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            The Portfolio
          </span>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
            Real results, real glow
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A peek at some of our favourite transformations. Your look could be
            next.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-3 md:gap-4">
          {gallery.map((item) => (
            <div
              key={item.src}
              className={`relative overflow-hidden rounded-2xl border border-border/60 ${item.span ?? ''}`}
            >
              <Image
                src={item.src || '/placeholder.svg'}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
