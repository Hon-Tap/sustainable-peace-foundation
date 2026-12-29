import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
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

const initialForm = {
  full_name: '',
  email: '',
  organization: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const location = useLocation()
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [notice, setNotice] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [error, setError] = useState('')

  const officialEmail = spfContent?.email || 'info@spf-southsudan.org'
  const phoneHref = spfContent?.phone || '+211917350360'
  const phoneDisplay = spfContent?.formattedPhone || phoneHref
  const payams = spfContent?.payams || [
    'Kotobi',
    'Bangolo',
    'Mundri Central',
    'Amadi',
  ]

  useEffect(() => {
    const incomingTopic = location.state?.topic
    if (incomingTopic) {
      setForm((prev) =>
        prev.subject ? prev : { ...prev, subject: `Inquiry: ${incomingTopic}` }
      )
    }
  }, [location.state])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(officialEmail)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setNotice('')
    setSubmitted(false)

    if (!isSupabaseConfigured || !supabase) {
      setError(
        `Online form is not connected yet. Please email us directly at ${officialEmail}.`
      )
      return
    }

    const payload = {
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      organization: form.organization.trim() || null,
      subject: form.subject.trim() || null,
      message: form.message.trim(),
      status: 'new',
    }

    setSubmitting(true)

    const { error: insertError } = await supabase
      .from('contact_inquiries')
      .insert([payload])

    if (insertError) {
      setSubmitting(false)
      setError(
        `We could not send your message right now. Please try again or email us directly at ${officialEmail}.`
      )
      return
    }

    // Best-effort email alert to info@spf-southsudan.org via Supabase Edge Function
    const { error: notifyError } = await supabase.functions.invoke(
      'send-contact-email',
      { body: { ...payload, to: officialEmail } }
    )

    setSubmitting(false)
    setSubmitted(true)
    setForm(initialForm)

    if (notifyError) {
      setNotice(
        `Your message was saved, though automatic email dispatch to ${officialEmail} could not be confirmed.`
      )
    }
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-stone-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-spf-forest py-14 text-white sm:py-18">
        <img
          src={encodeURI('/images/WesternEquatoria greenness.jpg')}
          alt="Mundri West landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/85 to-emerald-950/90" />
        <div className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-spf-sun backdrop-blur-xs">
              <MessageSquare className="h-3.5 w-3.5" />
              Contact Us
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Let’s Build Resilient Communities{' '}
              <span className="text-spf-sun">Together</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50/90 sm:text-lg">
              Reach out to our team in Mundri West County regarding
              partnerships, research collaborations, donor compliance, or
              general inquiries.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* LEFT: CONTACT DETAILS */}
          <div className="lg:col-span-5">
            <Reveal direction="right">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-stone-200/90 bg-spf-surface p-7 shadow-xl shadow-emerald-950/5 sm:p-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                    Direct Channels
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-spf-forest">
                    Get in Touch
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    Connect with our office for partnerships, field coordination,
                    or accountability questions.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-2xs">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spf-forest text-white">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                          Headquarters &amp; Field Base
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-stone-800">
                          {spfContent.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-2xs">
                      <div className="flex min-w-0 items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spf-leaf text-white">
                          <Mail className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                            Official Email
                          </p>
                          <a
                            href={`mailto:${officialEmail}`}
                            className="mt-0.5 block break-all text-sm font-semibold text-spf-forest hover:text-spf-leaf hover:underline"
                          >
                            {officialEmail}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy official email address"
                        className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 text-[11px] font-semibold text-stone-600 transition-colors hover:border-spf-leaf hover:bg-spf-surface hover:text-spf-forest"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-spf-leaf" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-2xs">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spf-sun text-spf-forest">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                          Phone
                        </p>
                        <a
                          href={`tel:${phoneHref}`}
                          className="mt-0.5 block text-sm font-semibold text-spf-forest hover:text-spf-leaf hover:underline"
                        >
                          {phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-emerald-200/70 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-spf-forest">
                      Operational Payams
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {payams.map((payam) => (
                        <span
                          key={payam}
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white px-3 py-1 text-xs font-semibold text-spf-forest"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-spf-leaf" />
                          {payam}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-emerald-200/60 bg-white/95 px-4 py-3 text-xs text-stone-600">
                  <Clock className="h-4 w-4 shrink-0 text-spf-leaf" />
                  <span>We typically respond within 1–2 business days.</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: MESSAGE FORM */}
          <div className="lg:col-span-7">
            <Reveal direction="left" delay={100}>
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-stone-200/90 bg-white p-7 shadow-xl shadow-emerald-950/5 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-5">
                  <div>
                    <h2 className="text-2xl font-bold text-spf-forest">
                      Send a Message
                    </h2>
                    <p className="mt-1 text-sm text-stone-500">
                      Fields marked with * are required.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-spf-surface px-3.5 py-1 text-xs font-semibold text-spf-forest ring-1 ring-emerald-200/70">
                    <ShieldCheck className="h-3.5 w-3.5 text-spf-leaf" />
                    Direct &amp; Secure
                  </span>
                </div>

                <div aria-live="polite">
                  {submitted && (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-spf-leaf" />
                      <div>
                        <p>
                          Thank you! Your message has been received by
                          Sustainable Peace Foundation.
                        </p>
                        {notice && (
                          <p className="mt-1 text-xs text-amber-800">{notice}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                      {error}
                    </div>
                  )}
                </div>

                <fieldset disabled={submitting} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="full_name"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-600"
                    >
                      Full Name *
                    </label>
                    <input
                      id="full_name"
                      type="text"
                      name="full_name"
                      required
                      minLength={2}
                      placeholder="Your full name"
                      value={form.full_name}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-stone-600"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        placeholder="name@organization.org"
                        value={form.email}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-bold uppercase tracking-wider text-stone-600"
                      >
                        Organization
                      </label>
                      <input
                        id="organization"
                        type="text"
                        name="organization"
                        placeholder="NGO, University, Donor"
                        value={form.organization}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-600"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      placeholder="Partnership, research, or general inquiry"
                      value={form.subject}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-stone-600"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      placeholder="How can we collaborate?"
                      value={form.message}
                      onChange={handleChange}
                      className="mt-1.5 w-full resize-y rounded-2xl border border-stone-200 bg-stone-50/70 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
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
                </fieldset>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}