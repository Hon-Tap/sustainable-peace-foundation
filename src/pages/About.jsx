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
      'Enforcing CPA-managed grant accounting, competitive procurement, dual-signature internal controls, and 0% indirect overhead.',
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

const STRATEGIC_PILLARS = [
  {
    title: 'Biodiversity & Watershed Conservation',
    description:
      'Partnering with elders, women, youth, and traditional authorities to map vulnerable habitats, establish community conservation bylaws, and restore riparian buffers through native agroforestry.',
  },
  {
    title: 'Climate-Resilient Agriculture & Food Security',
    description:
      'Running participatory farmer field schools, drought-tolerant crop trials, soil-health management, and community seed multiplication—without reliance on direct humanitarian food handouts.',
  },
  {
    title: 'Applied Science & Institutional Capacity',
    description:
      'Equipping local staff and community monitors to collect GPS, climate, soil, and biodiversity data, generating open-access evidence for better land-use decisions.',
  },
  {
    title: 'Science–Community–Policy Partnerships',
    description:
      'Convening local and regional forums that link farmers, civil society, agricultural/environmental scientists, and county authorities to shape supportive conservation policies.',
  },
]

const GOVERNANCE_HIGHLIGHTS = [
  {
    label: 'Deep Grassroots Legitimacy',
    detail:
      'Direct working relationships with traditional chiefs, women’s associations, youth groups, and payam administrators across Kotobi, Bangolo, Mundri Central, and Amadi.',
    icon: Users,
  },
  {
    label: 'Fiduciary Rigor',
    detail:
      'CPA-managed financial systems ensuring 100% traceability of donor funds and strict adherence to grant budgets with 0% indirect overhead.',
    icon: Scale,
  },
  {
    label: 'Seed-to-Scale Growth Strategy',
    detail:
      'Structured to deliver verifiable, data-backed pilot results that demonstrate institutional readiness for multi-year partnerships with international foundations and bilateral donors.',
    icon: TrendingUp,
  },
]

export default function About() {
  const payams = spfContent?.payams?.length ? spfContent.payams : PAYAMS

  return (
    <div className="overflow-x-clip bg-white">
      {/* CENTERED HERO */}
      <section className="relative flex min-h-[68vh] items-center justify-center overflow-hidden bg-spf-forest text-white">
        <img
          src={encodeURI('/images/WesternEquatoria greenness.jpg')}
          alt="Lush green landscape in Western Equatoria State"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-spf-forest/80 via-spf-forest/65 to-spf-forest/90" />

        <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-20 text-center sm:px-6 sm:pt-24 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5" />
              Mundri West County, Western Equatoria State
            </span>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              About <span className="text-spf-sun">Sustainable Peace</span> Foundation
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-green-50/95 sm:text-lg">
              Locally Led Conservation, Climate Resilience &amp; Food Security in
              South Sudan — uniting traditional community stewardship, applied
              agricultural science, and transparent governance.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-green-50">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                <Leaf className="h-3.5 w-3.5 text-spf-sun" />
                National NGO, South Sudan
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                <Sprout className="h-3.5 w-3.5 text-spf-sun" />
                4 Operational Payams
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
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
          <article className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 bg-spf-surface/60 px-6 py-4 sm:px-10">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-spf-forest">
                <BookOpen className="h-4 w-4 text-spf-leaf" />
                <span>Who We Are</span>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gray-600 shadow-xs">
                Newly Established National NGO, South Sudan
              </span>
            </div>

            <div className="px-6 py-10 sm:px-10 sm:py-12">
              <div className="grid items-center gap-10 md:grid-cols-12">
                <div className="md:col-span-8">
                  <h2 className="text-3xl font-bold text-spf-forest sm:text-4xl">
                    Grassroots Stewardship &amp; Self-Reliance
                  </h2>

                  <p className="mt-5 text-base leading-relaxed text-gray-700 sm:text-[17px]">
                    Sustainable Peace Foundation is a grassroots, locally led
                    non-governmental organization dedicated to protecting
                    biodiversity, restoring degraded ecosystems, and building
                    climate-resilient smallholder food systems in Mundri West
                    County, South Sudan. Founded by seasoned local development
                    practitioners, the Foundation bridges traditional community
                    stewardship with applied agricultural science and transparent
                    governance—moving rural communities beyond short-term relief
                    toward long-term ecological and economic self-reliance.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {payams.map((payam) => (
                      <span
                        key={payam}
                        className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50/70 px-3.5 py-1 text-xs font-semibold text-spf-forest"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-spf-leaf" />
                        {payam} Payam
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center md:col-span-4">
                  <div className="w-full max-w-[210px] rounded-2xl border border-stone-200 bg-stone-50/60 p-5">
                    <img
                      src={spfLogo}
                      alt="Sustainable Peace Foundation emblem"
                      className="mx-auto h-32 w-auto object-contain"
                    />
                  </div>
                  <p className="mt-3 text-center text-xs leading-relaxed text-gray-500">
                    sustainablepeacefoundation@gmail.com
                    <br />
                    +211 917 350 360
                  </p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* VISION & MISSION */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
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

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-2xl border border-green-100 bg-white p-8 shadow-sm sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-spf-forest">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-spf-forest">
                Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-gray-700">
                Resilient rural communities in South Sudan thriving alongside
                healthy, biodiverse ecosystems and sustainable local food
                systems.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex h-full flex-col rounded-2xl border border-amber-100 bg-white p-8 shadow-sm sm:p-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-spf-forest">
                Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-gray-700">
                To conserve natural resources, advance climate-smart smallholder
                agriculture, strengthen local scientific capacity, and connect
                grassroots communities with researchers and decision-makers.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-spf-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Principles
              </span>
              <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                Core Values
              </h2>
              <p className="mt-3 text-sm text-gray-600 sm:text-base">
                The standards guiding our conservation work, community
                partnerships, and donor accountability.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, idx) => {
              const Icon = value.icon
              return (
                <Reveal key={value.title} delay={idx * 70}>
                  <div className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-7 shadow-xs transition-shadow hover:shadow-md">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-spf-forest">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-spf-forest">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* CORE STRATEGIC PILLARS */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
              Strategy
            </span>
            <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
              Core Strategic Pillars
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {STRATEGIC_PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 80}>
              <article className="h-full rounded-2xl border border-stone-200 bg-white p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-spf-leaf">
                  Pillar 0{index + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold text-spf-forest">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GOVERNANCE, ACCOUNTABILITY & VALUE PROPOSITION */}
      <section className="border-y border-stone-200/80 bg-stone-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                Accountability
              </span>
              <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                Governance, Accountability &amp; Value Proposition
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {GOVERNANCE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-stone-200 bg-white p-7"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-spf-forest">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-spf-forest">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {item.detail}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-14 text-white shadow-2xl sm:px-14 sm:py-16">
            <img
              src="/images/farm-land.jpg"
              alt="Farmland representing community-led agriculture"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/92 via-stone-900/85 to-stone-800/75" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
                  <Sprout className="h-3.5 w-3.5" />
                  Work With Us
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Partner with Sustainable Peace Foundation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                  Explore our strategic programs or reach out to discuss
                  partnerships, field research, and donor-compliant initiatives
                  across Kotobi, Bangolo, Mundri Central, and Amadi.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  to="/programs"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-7 py-3.5 text-sm font-bold text-stone-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Explore Programs
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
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