import { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { spfContent } from '../data/spfContent'
import { isSupabaseConfigured, supabase } from '../services/supabase'

const OFFICIAL_EMAIL = 'info@sustainablepeacefoundation.org'

const initialForm = {
  full_name: '',
  email: '',
  organization: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitted(false)

    if (!isSupabaseConfigured || !supabase) {
      setError(
        `Online form is not connected yet. Please email us directly at ${OFFICIAL_EMAIL}.`
      )
      return
    }

    setSubmitting(true)
    const { error: insertError } = await supabase
      .from('contact_inquiries')
      .insert([
        {
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          organization: form.organization.trim() || null,
          subject: form.subject.trim() || null,
          message: form.message.trim(),
          status: 'new',
        },
      ])

    setSubmitting(false)

    if (insertError) {
      setError(
        'We could not send your message right now. Please try again or email us directly.'
      )
      return
    }

    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <div className="overflow-x-clip bg-white">
      {/* COMPACT EDITORIAL HERO */}
      <section className="relative bg-spf-forest text-white">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80"
          alt="Mundri West landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/90 to-spf-leaf/75" />
        <div className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
              <MessageSquare className="h-3.5 w-3.5" />
              Contact Us
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Let’s Build Resilient Communities{' '}
              <span className="text-spf-sun">Together</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-100 sm:text-lg">
              Reach out to our team in Mundri West County regarding
              partnerships, research collaborations, donor compliance, or
              general inquiries.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLOATING CONTACT GRID */}
      <section className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT: CONTACT DETAILS CARD */}
          <div className="lg:col-span-5">
            <Reveal direction="right">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-stone-200 bg-spf-surface p-7 shadow-xl sm:p-9">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                    Direct Channels
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-spf-forest sm:text-3xl">
                    Get in Touch
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    Whether you are a researcher, community leader, foundation,
                    or donor, we welcome your message.
                  </p>

                  <div className="mt-8 space-y-5">
                    <div className="flex items-start gap-4 rounded-2xl border border-green-100 bg-white p-4 shadow-xs transition-shadow hover:shadow-md">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-spf-forest text-white">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Headquarters &amp; Field Base
                        </p>
                        <p className="mt-1 text-sm font-medium text-gray-800">
                          {spfContent.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 rounded-2xl border border-green-100 bg-white p-4 shadow-xs transition-shadow hover:shadow-md">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-spf-leaf text-white">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Official Email
                        </p>
                        <a
                          href={`mailto:${OFFICIAL_EMAIL}`}
                          className="mt-1 block break-all text-sm font-semibold text-spf-forest transition-colors hover:text-spf-leaf"
                        >
                          {OFFICIAL_EMAIL}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 rounded-2xl border border-green-100 bg-white p-4 shadow-xs transition-shadow hover:shadow-md">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-spf-sun text-spf-forest">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Phone
                        </p>
                        <a
                          href={`tel:${spfContent.phone}`}
                          className="mt-1 block text-sm font-semibold text-spf-forest transition-colors hover:text-spf-leaf"
                        >
                          {spfContent.phone}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Operational Payams */}
                  <div className="mt-8 border-t border-green-200/70 pt-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-spf-forest">
                      Operational Payams
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {spfContent.payams.map((payam) => (
                        <span
                          key={payam}
                          className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-white px-3 py-1 text-xs font-semibold text-spf-forest"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-spf-leaf" />
                          {payam}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Response note */}
                <div className="mt-8 flex items-center gap-2.5 rounded-xl bg-white/80 px-4 py-3 text-xs text-gray-600">
                  <Clock className="h-4 w-4 shrink-0 text-spf-leaf" />
                  <span>We typically respond within 1–2 business days.</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: MESSAGE FORM */}
          <div className="lg:col-span-7">
            <Reveal direction="left" delay={120}>
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-gray-200 bg-white p-7 shadow-xl sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-5">
                  <div>
                    <h2 className="text-2xl font-bold text-spf-forest">
                      Send a Message
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Fields marked with * are required.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-spf-surface px-3 py-1 text-xs font-semibold text-spf-forest">
                    <ShieldCheck className="h-3.5 w-3.5 text-spf-leaf" />
                    Direct &amp; Secure
                  </span>
                </div>

                {submitted && (
                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-spf-leaf" />
                    <span>
                      Thank you! Your message has been received by Sustainable
                      Peace Foundation.
                    </span>
                  </div>
                )}

                {error && (
                  <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="full_name"
                      className="block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Full Name *
                    </label>
                    <input
                      id="full_name"
                      type="text"
                      name="full_name"
                      required
                      minLength={2}
                      placeholder="e.g. Jane Doe"
                      value={form.full_name}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-gray-200 bg-stone-50/50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-gray-600"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        placeholder="you@organization.org"
                        value={form.email}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-stone-50/50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-bold uppercase tracking-wider text-gray-600"
                      >
                        Organization
                      </label>
                      <input
                        id="organization"
                        type="text"
                        name="organization"
                        placeholder="NGO, University, Donor..."
                        value={form.organization}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-gray-200 bg-stone-50/50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      placeholder="Partnership inquiry, research collaboration..."
                      value={form.subject}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-gray-200 bg-stone-50/50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-gray-600"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      placeholder="Tell us how we can collaborate..."
                      value={form.message}
                      onChange={handleChange}
                      className="mt-1.5 w-full resize-y rounded-xl border border-gray-200 bg-stone-50/50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-spf-forest px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-spf-leaf hover:shadow-lg disabled:pointer-events-none disabled:opacity-60"
                  >
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    {submitting ? 'Sending Message...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}