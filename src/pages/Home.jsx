import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Compass,
  FileText,
  Handshake,
  MapPin,
  ShieldCheck,
  Sprout,
  Trees,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import spfLogo from '../assets/spf-logo.png'
import { spfContent } from '../data/spfContent'

const pillarIcons = {
  biodiversity: Trees,
  agriculture: Sprout,
  science_capacity: Compass,
  policy_partnerships: Handshake,
}

const pillarImages = {
  biodiversity: '/images/WesternEquatoria greenness.jpg',
  agriculture: '/images/farm-land.jpg',
  science_capacity: '/images/farm-produce.png',
  policy_partnerships: '/images/sustainable work.jpg',
}

// Starter preview items for the homepage news strip (swap with Supabase later)
const featuredUpdates = [
  {
    id: 'update-1',
    date: 'DECEMBER 2026',
    tag: 'Conservation',
    location: 'Kotobi Payam',
    title: 'Community Watershed & Riparian Buffer Mapping Launch',
    image: '/images/WesternEquatoria greenness.jpg',
  },
  {
    id: 'update-2',
    date: 'NOVEMBER 2026',
    tag: 'Agriculture',
    location: 'Bangolo Payam',
    title: 'Drought-Tolerant Crop Trials & Farmer Field School Prep',
    image: '/images/farm-land.jpg',
  },
  {
    id: 'update-3',
    date: 'OCTOBER 2026',
    tag: 'Partnerships',
    location: 'Mundri Central',
    title: 'Local Chiefs, Youth & County Leaders Policy Forum',
    image: '/images/sustainable work.jpg',
  },
]

const trustItems = [
  {
    icon: Award,
    title: '35 Years Leadership',
    description:
      'Seasoned local program management and community mobilization in Western Equatoria.',
  },
  {
    icon: ShieldCheck,
    title: 'CPA-Certified Controls',
    description:
      'Segregated grant accounting, competitive procurement, and dual-signature oversight.',
  },
  {
    icon: Sprout,
    title: '100% Traceable Funds',
    description:
      'Strict adherence to grant budgets with 0% indirect overhead.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-stone-50">
      {/* COMPACT CINEMATIC HERO */}
      <section className="relative flex min-h-[62vh] items-center bg-spf-forest text-white lg:min-h-[66vh]">
        <img
          src={encodeURI('/images/WesternEquatoria greenness.jpg')}
          alt="Lush green farmland and landscapes across Western Equatoria"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-spf-forest/95 via-spf-forest/80 to-emerald-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-spf-forest/85 via-transparent to-black/25" />

        <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="max-w-3xl">
            <Reveal delay={0} direction="down">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-xs">
                <MapPin className="h-3.5 w-3.5" />
                {spfContent.location}
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                Building Resilient{' '}
                <span className="text-spf-sun">Communities</span> &amp; Healthy
                Ecosystems
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50/95 sm:text-lg">
                {spfContent.tagline}. Moving rural households beyond short-term
                relief toward long-term ecological and economic self-reliance.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/programs"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-6 py-3 text-sm font-bold text-spf-forest shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Explore Our Programs
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white/20"
                >
                  Partner With Us
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FLOATING TRUST & ACCOUNTABILITY STRIP */}
      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={80}>
          <div className="grid gap-4 rounded-3xl border border-stone-200/90 bg-white p-4 shadow-xl shadow-emerald-950/5 sm:grid-cols-3 sm:gap-5 sm:p-6">
            {trustItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="group flex items-start gap-4 rounded-2xl border border-stone-100 bg-stone-50/60 p-4 transition-colors duration-200 hover:border-emerald-200 hover:bg-spf-surface/60"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-spf-forest shadow-xs ring-1 ring-emerald-900/10 transition-colors group-hover:bg-spf-forest group-hover:text-spf-sun">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-spf-forest">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </section>

      {/* ABOUT / WHO WE ARE SECTION */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal direction="right">
              <div className="group relative overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-5 shadow-md transition-shadow duration-300 hover:shadow-xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100">
                  <img
                    src={encodeURI('/images/sustainable work.jpg')}
                    alt="SPF field team and community members working together"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-spf-forest/70 via-transparent to-transparent p-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-spf-forest shadow-xs">
                      <MapPin className="h-3 w-3 text-spf-leaf" />
                      Western Equatoria Field Operations
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={spfLogo}
                      alt={`${spfContent.name} emblem`}
                      className="h-11 w-11 rounded-xl border border-stone-100 bg-spf-surface p-1.5 object-contain"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-spf-forest">
                        {spfContent.shortName} Field Team
                      </p>
                      <p className="text-stone-500">
                        Mundri West County, South Sudan
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-spf-leaf">
                    National NGO
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal direction="left" delay={100}>
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Who We Are
              </span>
              <h2 className="mt-2.5 text-3xl font-bold leading-snug text-spf-forest sm:text-4xl">
                Moving Beyond Short-Term Relief
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-700">
                {spfContent.whoWeAre}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200/80 bg-spf-surface p-5 shadow-2xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-spf-leaf">
                    Our Vision
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-800">
                    {spfContent.vision}
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-2xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-spf-leaf">
                    Our Mission
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-800">
                    {spfContent.mission}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-forest px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-spf-leaf"
                >
                  Read our full story
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/team"
                  className="inline-flex items-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-spf-forest transition-colors hover:border-spf-forest/40 hover:bg-stone-50"
                >
                  Meet the Team
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CORE STRATEGIC PILLARS */}
      <section className="border-y border-stone-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                  What We Do
                </span>
                <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                  Core Strategic Pillars
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-600 sm:text-base">
                  Bridging traditional community stewardship with applied
                  agricultural science across Kotobi, Bangolo, Mundri Central,
                  and Amadi Payams.
                </p>
              </div>
              <Link
                to="/programs"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-spf-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-spf-leaf"
              >
                <span>All programs</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {spfContent.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[pillar.id] || Trees
              const image = pillarImages[pillar.id] || '/images/farm-land.jpg'
              return (
                <Reveal key={pillar.id} delay={idx * 80}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-stone-50/70 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:bg-white hover:shadow-xl hover:shadow-emerald-950/5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                      <img
                        src={encodeURI(image)}
                        alt={pillar.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-spf-forest/70 via-spf-forest/15 to-transparent" />
                      <div className="absolute left-3 top-3 rounded-full bg-spf-forest/85 px-2.5 py-1 text-[11px] font-bold tracking-wider text-spf-sun backdrop-blur-xs">
                        0{idx + 1}
                      </div>
                      <div className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-spf-forest shadow-sm ring-1 ring-black/5">
                        <Icon className="h-5 w-5 text-spf-leaf" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-lg font-bold leading-snug text-spf-forest transition-colors group-hover:text-spf-leaf">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600">
                        {pillar.summary}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-stone-200/80 pt-4">
                        <Link
                          to={`/programs#${pillar.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-spf-forest transition-colors hover:text-spf-leaf"
                        >
                          Learn more
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* LATEST UPDATES / ACTIVITIES SECTION */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800">
                <FileText className="h-3.5 w-3.5" />
                From the field
              </span>
              <h2 className="mt-3 text-3xl font-bold text-spf-forest sm:text-4xl">
                Latest <span className="text-spf-leaf">updates</span>
              </h2>
            </div>
            <Link
              to="/updates"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-spf-forest px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-spf-leaf"
            >
              <span>All updates</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredUpdates.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
                  <img
                    src={encodeURI(item.image)}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-spf-forest shadow-xs backdrop-blur-xs">
                    {item.date}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-spf-surface px-2.5 py-1 font-semibold text-spf-forest">
                      {item.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-stone-500">
                      <MapPin className="h-3 w-3 text-spf-leaf" />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-3.5 flex-1 text-lg font-bold leading-snug text-spf-forest transition-colors group-hover:text-spf-leaf">
                    {item.title}
                  </h3>
                  <Link
                    to="/updates"
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-stone-100 pt-4 text-sm font-semibold text-spf-forest transition-colors hover:text-spf-leaf"
                  >
                    Read update
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BRIEF FIELD FOOTPRINT BANNER */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-spf-surface via-white to-emerald-50/60 p-7 shadow-xs md:flex-row md:items-center md:p-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Where We Work
              </span>
              <h2 className="mt-1.5 text-2xl font-bold text-spf-forest">
                Grounded in Mundri West County
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                Direct community partnerships across four operational payams.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {spfContent.payams.map((payam) => (
                <span
                  key={payam}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/90 bg-white px-4 py-2 text-sm font-semibold text-spf-forest shadow-2xs"
                >
                  <MapPin className="h-3.5 w-3.5 text-spf-leaf" />
                  {payam}
                </span>
              ))}
              <Link
                to="/where-we-work"
                className="group ml-1 inline-flex items-center gap-1 rounded-full bg-spf-forest/10 px-3.5 py-2 text-sm font-bold text-spf-forest transition-colors hover:bg-spf-forest hover:text-white"
              >
                Explore
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-spf-forest px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
            <img
              src={encodeURI('/images/farm-land.jpg')}
              alt="Agricultural land in Mundri West County"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-spf-forest/95 via-spf-forest/90 to-emerald-950/85" />

            <div className="relative">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun">
                Partnerships &amp; Grants
              </span>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
                Ready to support locally led resilience?
              </h2>
              <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-green-100 sm:text-base">
                Connect with our team in Mundri West County to discuss pilot
                partnerships, research collaboration, or donor compliance.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3.5">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-7 py-3.5 text-sm font-bold text-spf-forest shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/governance"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  View Governance
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}