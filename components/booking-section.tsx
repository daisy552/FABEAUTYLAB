'use client'

import { useState, type FormEvent } from 'react'
import { CircleCheck, CalendarHeart } from 'lucide-react'
import { Button } from '@/components/ui/button'

type BookingData = {
  name: string
  phone: string
  email: string
  service: string
  date: string
  time: string
  notes: string
}

const emptyBooking: BookingData = {
  name: '',
  phone: '',
  email: '',
  service: '',
  date: '',
  time: '',
  notes: '',
}

const inputClass =
  'w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20'

const labelClass = 'mb-1.5 block text-sm font-medium text-foreground'

export function BookingSection() {
  const [form, setForm] = useState<BookingData>(emptyBooking)
  const [errors, setErrors] = useState<Partial<Record<keyof BookingData, string>>>({})
  const [submitted, setSubmitted] = useState<BookingData | null>(null)

  function update<K extends keyof BookingData>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(data: BookingData) {
    const next: Partial<Record<keyof BookingData, string>> = {}
    if (!data.name.trim()) next.name = 'Please enter your name.'
    if (!data.phone.trim()) next.phone = 'Please enter your phone number.'
    if (!data.email.trim()) {
      next.email = 'Please enter your email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      next.email = 'Please enter a valid email.'
    }
    if (!data.service) next.service = 'Please choose a service.'
    if (!data.date) next.date = 'Please pick a date.'
    if (!data.time) next.time = 'Please pick a time.'
    return next
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setSubmitted(form)
  }

  function resetForm() {
    setForm(emptyBooking)
    setErrors({})
    setSubmitted(null)
  }

  return (
    <section id="booking" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div className="overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-lg shadow-primary/5">
        <div className="grid md:grid-cols-5">
          <div className="flex flex-col justify-center gap-4 bg-primary p-8 text-primary-foreground md:col-span-2 md:p-10">
            <CalendarHeart className="size-9" />
            <h2 className="text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
              Book your appointment
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-primary-foreground/85">
              Fill in your details and we&apos;ll confirm your booking shortly.
              Prefer to chat? Reach us on WhatsApp at +256 783 538519.
            </p>
            <ul className="mt-2 space-y-2 text-sm text-primary-foreground/85">
              <li>• Same-day slots often available</li>
              <li>• Friendly, unhurried appointments</li>
              <li>• Kira – Mulawa, Uganda</li>
            </ul>
          </div>

          <div className="p-6 md:col-span-3 md:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <CircleCheck className="size-14 text-primary" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                  Thank you, {submitted.name}!
                </h3>
                <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
                  Your request for a{' '}
                  <span className="font-medium text-primary">{submitted.service}</span>{' '}
                  appointment on{' '}
                  <span className="font-medium text-primary">{submitted.date}</span> at{' '}
                  <span className="font-medium text-primary">{submitted.time}</span> has
                  been received. We&apos;ll reach out via {submitted.phone} or{' '}
                  {submitted.email} to confirm.
                </p>
                <Button onClick={resetForm} variant="outline" className="mt-6 rounded-full bg-transparent">
                  Book another appointment
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className={labelClass}>
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    className={inputClass}
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    className={inputClass}
                    placeholder="+256 700 000000"
                    aria-invalid={!!errors.phone}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    className={inputClass}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="service" className={labelClass}>
                    Service
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => update('service', e.target.value)}
                    className={inputClass}
                    aria-invalid={!!errors.service}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    <option value="Lashes">Lashes</option>
                    <option value="Hair">Hair</option>
                    <option value="Brows">Brows</option>
                  </select>
                  {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service}</p>}
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="date" className={labelClass}>
                    Preferred date
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={form.date}
                    onChange={(e) => update('date', e.target.value)}
                    className={inputClass}
                    aria-invalid={!!errors.date}
                  />
                  {errors.date && <p className="mt-1 text-xs text-destructive">{errors.date}</p>}
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="time" className={labelClass}>
                    Preferred time
                  </label>
                  <input
                    id="time"
                    type="time"
                    value={form.time}
                    onChange={(e) => update('time', e.target.value)}
                    className={inputClass}
                    aria-invalid={!!errors.time}
                  />
                  {errors.time && <p className="mt-1 text-xs text-destructive">{errors.time}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="notes" className={labelClass}>
                    Notes <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    rows={3}
                    className={`${inputClass} resize-none`}
                    placeholder="Anything we should know? Inspo, allergies, questions…"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" className="w-full rounded-full text-base">
                    Request Appointment
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
