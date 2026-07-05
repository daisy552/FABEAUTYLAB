const lashPrices = [
  {
    name: 'Classic',
    price: 'UGX 80,000',
    description:
      'Single lash extension applied to each natural lash for a natural, mascara-like look.',
  },
  {
    name: 'Hybrid',
    price: 'UGX 80,000',
    description:
      'A mix of classic and volume lashes for a textured, balanced appearance with added length and volume.',
  },
  {
    name: 'Volume',
    price: 'UGX 100,000',
    description:
      'Multiple thinner lash extensions fanned out and applied to each natural lash for a fuller, dramatic look.',
  },
  {
    name: 'Mega Volume',
    price: 'UGX 120,000',
    description:
      'Ultra-fine extensions applied to each natural lash for the most voluminous, dense look.',
  },
  {
    name: 'Wet Set',
    price: 'UGX 100,000',
    description: 'Lash extensions styled to create a "wet" and glossy effect.',
  },
  {
    name: 'Wispy',
    price: 'UGX 100,000',
    description: 'Lash extensions applied for a soft, wispy and fluttery look.',
  },
]

const additionalServices = [
  {
    name: 'Lash Removal',
    price: 'UGX 20,000',
    description: 'Safe removal of lash extensions without damaging your natural lashes.',
  },
  {
    name: 'Lash Refill',
    price: 'Half the price of each set',
    description: 'Maintenance service to fill in and refresh your lash extensions.',
  },
]

export function LashPricingSection() {
  return (
    <section id="lash-pricing" className="bg-card">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Lash Extension
          </span>
          <h2 className="mt-4 text-balance font-serif text-3xl font-semibold leading-tight text-foreground md:text-4xl">
            Price List
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Every lash set is applied by hand and tailored to your eye shape and
            desired look.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-border/60 bg-background shadow-sm">
          <ul className="divide-y divide-border/60">
            {lashPrices.map((item) => (
              <li
                key={item.name}
                className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8"
              >
                <div className="sm:max-w-md">
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <span className="text-base font-semibold text-primary sm:whitespace-nowrap">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <h3 className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Additional Services
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {additionalServices.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-border/60 bg-background px-6 py-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-4">
                  <h4 className="font-serif text-lg font-semibold text-foreground">
                    {item.name}
                  </h4>
                  <span className="text-sm font-semibold text-primary sm:whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
