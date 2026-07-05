import { Clock, Mail, MapPin, Phone } from 'lucide-react'

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.5 3c.3 2.1 1.6 3.7 3.7 4.1v2.6c-1.3.1-2.6-.3-3.7-1v6.5c0 3.3-2.7 5.9-6 5.4-2.5-.4-4.4-2.5-4.5-5-.1-2.9 2.2-5.3 5.1-5.3.3 0 .6 0 .9.1v2.7c-.3-.1-.6-.2-.9-.2-1.3 0-2.4 1.1-2.3 2.5 0 1.2 1 2.2 2.2 2.3 1.4.1 2.5-1 2.5-2.3V3h3z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const hours = [
  { day: 'Mon – Fri', time: '9:00 AM – 7:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 6:00 PM' },
  { day: 'Sunday', time: 'By appointment' },
]

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-serif text-2xl font-semibold">Fa Beauty Lab</span>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.35em] text-primary-foreground/70">
              Brows · Lashes · Hair
            </p>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-primary-foreground/85">
              Beauty, elevated. A boutique studio dedicated to helping you feel
              confident and radiant.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.tiktok.com/@fabeautylab4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Fa Beauty Lab on TikTok"
                className="inline-flex size-10 items-center justify-center rounded-full bg-primary-foreground/15 transition-colors hover:bg-primary-foreground/25"
              >
                <TikTokIcon className="size-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Fa Beauty Lab on Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full bg-primary-foreground/15 transition-colors hover:bg-primary-foreground/25"
              >
                <InstagramIcon className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold">Visit &amp; Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>Kira – Mulawa, Uganda</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0" />
                <a href="tel:+256783538519" className="hover:underline">
                  +256 783 538519
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0" />
                <a href="mailto:hello@fabeautylab.com" className="hover:underline">
                  hello@fabeautylab.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <Clock className="size-4" /> Opening Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
              {hours.map((h) => (
                <li key={h.day} className="flex items-center justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-primary-foreground/70">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-6 text-center text-xs text-primary-foreground/70">
          © {new Date().getFullYear()} Fa Beauty Lab. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
