import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Compass,
  Database,
  Handshake,
  Leaf,
  MapPin,
  Scale,
  ShieldCheck,
  Sprout,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import spfLogo from '../assets/spf-logo.png'
import { spfContent } from '../data/spfContent'

const PAYAMS = ['Kotobi', 'Bangolo', 'Mundri Central', 'Amadi']

const CORE_VALUES = [
  {
    title: 'Grassroots Stewardship',
    description:
      'Rooting conservation and food-system work in traditional stewardship, community bylaws, and direct partnerships with elders, women, youth, and payam leaders.',
    icon: Leaf,
  },
  {
    title: 'Applied Science & Evidence',
    description:
      'Equipping local staff and monitors to collect GPS, climate, soil, and biodiversity data for open-access, practical land-use decisions.',
    icon: Database,
  },
  {
    title: 'Fiduciary Rigor & Transparency',
    description:
      'Enforcing segregated grant accounting, competitive procurement, dual-signature internal controls, and 0% indirect overhead.',
    icon: ShieldCheck,
  },
  {
    title: 'Self-Reliance Over Handouts',
    description:
      'Building durable resilience through farmer field schools, drought-tolerant trials, soil-health management, and seed multiplication.',
    icon: Sprout,
  },
  {
    title: 'Science–Community–Policy Alignment',
    description:
      'Connecting local farmers, civil society, scientists, and county authorities in regional forums that support lasting conservation policy.',
    icon: Handshake,
  },
  {
    title: 'Seed-to-Scale Accountability',
    description:
      'Delivering verifiable pilot outcomes that demonstrate readiness for multi-year partnerships with foundations and bilateral donors.',
    icon: TrendingUp,
  },
]

const GOVERNANCE_ICONS = [Users, Scale, TrendingUp]

export default function About() {
  const payams = spfContent?.payams?.length ? spfContent.payams : PAYAMS
  const pillars = spfContent?.pillars || []
  const governanceItems = spfContent?.governance || []
  const contactEmail = spfContent?.email || 'info@spf-southsudan.org'
  const contactPhone = spfContent?.formattedPhone || spfContent?.phone || '+211 917 350 360'

  return (
    <div className="min-h-screen overflow-x-clip bg-stone-50">
      {/* CENTERED HERO */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-spf-forest text-white lg:min-h-[64vh]">
        <img
          src={encodeURI('/images/WesternEquatoria greenness.jpg')}
          alt="Lush green landscape in Western Equatoria State"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-spf-forest/85 via-spf-forest/70 to-spf-forest/95" />
        <div className="absolute -right-24 top-10 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pt-20 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5" />
              {spfContent?.location || 'Mundri West County, Western Equatoria State'}
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              About <span className="text-spf-sun">Sustainable Peace</span> Foundation
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-green-50/95 sm:text-lg">
              {spfContent?.tagline} — uniting traditional community stewardship,
              applied agricultural science, and transparent governance.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-green-50">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-xs">
                <Leaf className="h-3.5 w-3.5 text-spf-sun" />
                National NGO, South Sudan
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-xs">
                <Sprout className="h-3.5 w-3.5 text-spf-sun" />
                {payams.length} Operational Payams
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-spf-sun" />
                0% Indirect Overhead
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <article className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xl shadow-emerald-950/5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 bg-spf-surface/70 px-6 py-4 sm:px-10">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-spf-forest">
                <BookOpen className="h-4 w-4 text-spf-leaf" />
                <span>Who We Are</span>
              </div>
              <span className="rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-stone-600 shadow-2xs ring-1 ring-stone-200/70">
                {spfContent?.legalStatus || 'National NGO, South Sudan'}
              </span>
            </div>

            <div className="px-6 py-9 sm:px-10 sm:py-11">
              <div className="grid items-center gap-10 md:grid-cols-12">
                <div className="md:col-span-8">
                  <h2 className="text-3xl font-bold text-spf-forest sm:text-4xl">
                    Grassroots Stewardship &amp; Self-Reliance
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-stone-700 sm:text-[17px]">
                    {spfContent?.whoWeAre}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {payams.map((payam) => (
                      <span
                        key={payam}
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-1 text-xs font-semibold text-spf-forest"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-spf-leaf" />
                        {payam} Payam
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center md:col-span-4">
                  <div className="w-full max-w-[210px] rounded-2xl border border-stone-200/90 bg-gradient-to-b from-spf-surface to-stone-50 p-5 shadow-2xs">
                    <img
                      src={spfLogo}
                      alt={`${spfContent?.name || 'Sustainable Peace Foundation'} emblem`}
                      className="mx-auto h-32 w-auto object-contain"
                    />
                  </div>
                  <div className="mt-3 space-y-0.5 text-center text-xs leading-relaxed text-stone-600">
                    <a
                      href={`mailto:${contactEmail}`}
                      className="block font-medium text-spf-forest hover:text-spf-leaf hover:underline"
                    >
                      {contactEmail}
                    </a>
                    <a
                      href={`tel:${spfContent?.phone || '+211917350360'}`}
                      className="block text-stone-500 hover:text-spf-forest"
                    >
                      {contactPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* VISION & MISSION */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
              Direction
            </span>
            <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
              Vision &amp; Mission
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal delay={80}>
            <div className="group flex h-full flex-col rounded-3xl border border-emerald-200/80 bg-white p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest ring-1 ring-emerald-900/10 transition-colors group-hover:bg-spf-forest group-hover:text-spf-sun">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-spf-forest">
                Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-stone-700">
                {spfContent?.vision}
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="group flex h-full flex-col rounded-3xl border border-amber-200/80 bg-white p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-800 ring-1 ring-amber-200/70 transition-colors group-hover:bg-spf-forest group-hover:text-spf-sun">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-spf-forest">
                Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-stone-700">
                {spfContent?.mission}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="border-y border-stone-200 bg-spf-surface py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Principles
              </span>
              <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                Core Values
              </h2>
              <p className="mt-3 text-sm text-stone-600 sm:text-base">
                The standards guiding our conservation work, community
                partnerships, and donor accountability.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, idx) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={idx * 70}>
                  <article className="group flex h-full flex-col rounded-3xl border border-stone-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest ring-1 ring-emerald-900/10 transition-colors group-hover:bg-spf-forest group-hover:text-spf-sun">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-spf-forest transition-colors group-hover:text-spf-leaf">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone-600">
                      {value.description}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* CORE STRATEGIC PILLARS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Strategy
              </span>
              <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                Core Strategic Pillars
              </h2>
            </div>
            <Link
              to="/programs"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-spf-forest transition-colors hover:text-spf-leaf"
            >
              <span>Explore program details</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.id || pillar.title} delay={index * 75}>
              <article className="group flex h-full flex-col rounded-3xl border border-stone-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-spf-surface px-3 py-1 text-xs font-bold uppercase tracking-wider text-spf-forest">
                    Pillar 0{index + 1}
                  </span>
                  <Link
                    to={pillar.id ? `/programs#${pillar.id}` : '/programs'}
                    className="text-xs font-semibold text-spf-leaf hover:text-spf-forest"
                  >
                    View →
                  </Link>
                </div>
                <h3 className="mt-4 text-xl font-bold text-spf-forest transition-colors group-hover:text-spf-leaf">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600 sm:text-base">
                  {pillar.summary || pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GOVERNANCE, ACCOUNTABILITY & VALUE PROPOSITION */}
      <section className="border-y border-stone-200/80 bg-stone-100/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                  Accountability
                </span>
                <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                  Governance, Accountability &amp; Value Proposition
                </h2>
              </div>
              <Link
                to="/team"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-spf-forest transition-colors hover:text-spf-leaf"
              >
                <span>Meet the leadership team</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {governanceItems.map((item, idx) => {
              const Icon = GOVERNANCE_ICONS[idx] || ShieldCheck
              return (
                <article
                  key={item.title}
                  className="group flex h-full flex-col rounded-3xl border border-stone-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-spf-surface text-spf-forest ring-1 ring-emerald-900/10 transition-colors group-hover:bg-spf-forest group-hover:text-spf-sun">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-spf-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-spf-forest px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
            <img
              src={encodeURI('/images/farm-land.jpg')}
              alt="Farmland representing community-led agriculture"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-spf-forest/95 via-spf-forest/90 to-emerald-950/85" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-xs">
                  <Sprout className="h-3.5 w-3.5" />
                  Work With Us
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Partner with Sustainable Peace Foundation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-green-100 sm:text-base">
                  Explore our strategic programs or reach out to discuss
                  partnerships, field research, and donor-compliant initiatives
                  across {payams.join(', ')}.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  to="/programs"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-7 py-3.5 text-sm font-bold text-spf-forest shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}