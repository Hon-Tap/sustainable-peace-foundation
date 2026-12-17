import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Leaf,
  MapPin,
  ShieldCheck,
  Sprout,
  Target,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import spfLogo from '../assets/spf-logo.png'
import { spfContent } from '../data/spfContent'

const roleIcons = [Award, Sprout, ShieldCheck]

export default function About() {
  const [selectedMember, setSelectedMember] = useState(null)

  // Close bio modal with Escape key & lock body scroll while open
  useEffect(() => {
    if (!selectedMember) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedMember(null)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedMember])

  return (
    <div className="overflow-x-clip">
      {/* HERO SECTION */}
      <section className="relative bg-spf-forest text-white">
        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80"
          alt="Green farmland and conservation landscape"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/85 to-spf-leaf/70" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7">
              <Reveal direction="down">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5" />
                  About Sustainable Peace Foundation
                </span>
              </Reveal>
              <Reveal delay={120}>
                <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
                  Grounded in Community, Guided by{' '}
                  <span className="relative inline-block text-spf-sun">
                    Science
                    <svg
                      className="absolute -bottom-2 left-0 w-full text-spf-sun/70"
                      viewBox="0 0 180 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 9C45 2 135 2 178 9"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={220}>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-green-100 sm:text-lg">
                  {spfContent.tagline} — uniting traditional stewardship,
                  climate-smart agriculture, and transparent governance in
                  Mundri West County.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-green-50">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                    <Leaf className="h-3.5 w-3.5 text-spf-sun" />
                    Locally Led NGO
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                    <Sprout className="h-3.5 w-3.5 text-spf-sun" />
                    4 Operational Payams
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                    <ShieldCheck className="h-3.5 w-3.5 text-spf-sun" />
                    0% Indirect Overhead
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Hero Right Featured Visual */}
            <div className="lg:col-span-5">
              <Reveal delay={200} direction="left">
                <div className="relative mx-auto max-w-md">
                  <div className="overflow-hidden rounded-3xl border-4 border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
                    <img
                      src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80"
                      alt="Lush crops and sustainable agriculture representing SPF's mission"
                      className="h-64 w-full rounded-2xl object-cover sm:h-72"
                    />
                  </div>
                  <div className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border border-green-100 bg-white px-4 py-2.5 text-spf-forest shadow-lg">
                    <img
                      src={spfLogo}
                      alt={`${spfContent.name} emblem`}
                      className="h-9 w-9 object-contain"
                    />
                    <div className="leading-tight">
                      <p className="text-xs font-bold">{spfContent.shortName}</p>
                      <p className="text-[10px] font-medium text-gray-500">
                        Western Equatoria, SS
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* RULED-PAPER "WHO WE ARE" EDITORIAL SHEET */}
      <section className="relative z-10 mx-auto -mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <article
            className="relative overflow-hidden rounded-3xl border border-stone-200 bg-[#FFFCF5] shadow-xl"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent, transparent 35px, rgba(13, 82, 37, 0.08) 36px)',
            }}
          >
            <div
              className="pointer-events-none absolute bottom-0 left-14 top-0 hidden w-px bg-rose-300/60 sm:block"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200/80 bg-[#FAF6EC]/90 px-6 py-4 sm:pl-20 sm:pr-10">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-spf-forest">
                <BookOpen className="h-4 w-4 text-spf-leaf" />
                <span>Organizational Profile</span>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gray-600 shadow-xs">
                {spfContent.legalStatus}
              </span>
            </div>

            <div className="px-6 py-10 sm:py-12 sm:pl-20 sm:pr-12">
              <div className="grid items-start gap-10 md:grid-cols-12">
                <div className="md:col-span-8">
                  <h2 className="text-3xl font-bold leading-snug text-spf-forest sm:text-4xl">
                    Who We Are
                  </h2>

                  <p className="mt-6 text-base leading-[36px] text-gray-800 sm:text-[17px]">
                    {spfContent.whoWeAre}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {spfContent.payams.map((payam) => (
                      <span
                        key={payam}
                        className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-spf-forest"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-spf-leaf" />
                        {payam} Payam
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-center md:col-span-4">
                  <div className="w-full max-w-[220px] rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                    <img
                      src={spfLogo}
                      alt={`${spfContent.name} emblem`}
                      className="mx-auto h-36 w-auto object-contain"
                    />
                  </div>
                  <p className="mt-3 text-center text-xs font-medium text-gray-500">
                    Mundri West County,
                    <br />
                    Western Equatoria State
                  </p>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      {/* SKETCH-STYLE VISION & MISSION CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
              Our Compass
            </span>
            <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
              Vision &amp; Mission
            </h2>
            <p className="mt-3 text-sm text-gray-600 sm:text-base">
              The long-term future we picture for South Sudan’s rural
              communities — and how we work toward it every day.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {/* Vision Sketch Card */}
          <Reveal delay={100} direction="right">
            <div className="group relative h-full rotate-[-1deg] rounded-2xl border-2 border-dashed border-spf-leaf/60 bg-gradient-to-br from-[#F2FAF3] to-[#E6F4E8] p-8 shadow-[6px_6px_0px_0px_rgba(13,82,37,0.18)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(46,155,62,0.28)] sm:p-10">
              <div
                className="pointer-events-none absolute -top-3.5 left-10 h-6 w-20 -rotate-2 rounded-xs bg-spf-leaf/25 backdrop-blur-xs"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-spf-forest/20 bg-white text-spf-forest shadow-xs">
                  <Compass className="h-6 w-6" />
                </div>
                <span className="font-display text-xs font-bold uppercase tracking-widest text-spf-leaf">
                  01 / Direction
                </span>
              </div>

              <h3 className="mt-6 text-3xl font-bold italic text-spf-forest">
                <span className="relative inline-block">
                  Our Vision
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full text-spf-leaf"
                    viewBox="0 0 140 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7C40 2 95 2 138 6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h3>

              <p className="mt-5 text-base leading-relaxed text-gray-800 sm:text-[17px]">
                {spfContent.vision}
              </p>

              <Leaf className="mt-6 h-5 w-5 text-spf-leaf/50 transition-transform duration-300 group-hover:rotate-12" />
            </div>
          </Reveal>

          {/* Mission Sketch Card */}
          <Reveal delay={200} direction="left">
            <div className="group relative h-full rotate-[1deg] rounded-2xl border-2 border-dashed border-amber-500/70 bg-gradient-to-br from-[#FFFDF5] to-[#FEF5DC] p-8 shadow-[6px_6px_0px_0px_rgba(246,185,30,0.28)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(246,185,30,0.42)] sm:p-10">
              <div
                className="pointer-events-none absolute -top-3.5 right-10 h-6 w-20 rotate-2 rounded-xs bg-amber-300/45 backdrop-blur-xs"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-amber-500/30 bg-white text-amber-700 shadow-xs">
                  <Target className="h-6 w-6" />
                </div>
                <span className="font-display text-xs font-bold uppercase tracking-widest text-amber-700">
                  02 / Action
                </span>
              </div>

              <h3 className="mt-6 text-3xl font-bold italic text-spf-forest">
                <span className="relative inline-block">
                  Our Mission
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full text-amber-500"
                    viewBox="0 0 150 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7C42 2 105 2 148 6"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h3>

              <p className="mt-5 text-base leading-relaxed text-gray-800 sm:text-[17px]">
                {spfContent.mission}
              </p>

              <Sprout className="mt-6 h-5 w-5 text-amber-600/60 transition-transform duration-300 group-hover:-rotate-12" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* LEADERSHIP & CORE TECHNICAL TEAM (With Avatar Placeholders + Bio Modal) */}
      <section className="bg-spf-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-spf-leaf">
                <Users className="h-4 w-4" />
                Our Team
              </span>
              <h2 className="mt-2 text-3xl font-bold text-spf-forest sm:text-4xl">
                Leadership &amp; Core Technical Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600 sm:text-base">
                Although newly established, Sustainable Peace Foundation is
                anchored by experienced leadership and specialized technical
                personnel already based in Mundri West County.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {spfContent.leadership.map((member, idx) => {
              const RoleIcon = roleIcons[idx] || Award
              return (
                <Reveal key={member.role} delay={idx * 120}>
                  <div className="group flex h-full flex-col items-center rounded-3xl border border-gray-200/80 bg-white p-8 text-center shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-green-200 hover:shadow-xl">
                    {/* Profile Image Placeholder */}
                    <div className="relative">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-spf-surface bg-gradient-to-br from-stone-100 to-green-50 text-spf-forest/50 shadow-inner transition-transform duration-300 group-hover:scale-105">
                        <UserRound className="h-11 w-11" strokeWidth={1.6} />
                      </div>
                      <span className="absolute -bottom-1 -right-1 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-spf-forest text-white shadow-sm">
                        <RoleIcon className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Credential Pill */}
                    <span className="mt-5 rounded-full bg-green-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-spf-forest">
                      {member.credential}
                    </span>

                    {/* Name Placeholder */}
                    <p className="mt-4 text-sm font-medium italic text-gray-400">
                      {member.name || 'Full Name Coming Soon'}
                    </p>

                    {/* Title / Role */}
                    <h3 className="mt-1 flex-1 text-xl font-bold text-spf-forest">
                      {member.role}
                    </h3>

                    {/* Bio Modal Trigger */}
                    <button
                      type="button"
                      onClick={() => setSelectedMember({ ...member, idx })}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-spf-forest/20 bg-spf-surface px-5 py-2.5 text-sm font-semibold text-spf-forest transition-all duration-200 hover:border-spf-forest hover:bg-spf-forest hover:text-white"
                    >
                      <span>View Full Bio</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* REDUCED-GREENNESS CTA SECTION (Warm Slate / Charcoal Neutral) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-14 text-white shadow-2xl sm:px-14 sm:py-16">
            <img
              src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80"
              alt="Lush green forest canopy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/92 via-stone-900/85 to-stone-800/75" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
                  <Sprout className="h-3.5 w-3.5" />
                  Work With Us
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  See how we turn grassroots stewardship into lasting impact
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                  Explore our four strategic pillars or reach out to discuss
                  partnerships, field research, and donor-compliant programs in
                  Mundri West County.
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
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* LEADERSHIP BIO MODAL */}
      <div
        onClick={() => setSelectedMember(null)}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs transition-opacity duration-300 ${
          selectedMember
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!selectedMember}
      >
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-lg overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl transition-all duration-300 ${
            selectedMember
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-6 scale-95 opacity-0'
          }`}
        >
          {selectedMember && (
            <>
              {/* Modal Top Banner */}
              <div className="relative bg-spf-surface px-8 pb-6 pt-8 text-center">
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
                  aria-label="Close bio modal"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-stone-100 to-green-100 text-spf-forest/60 shadow-md">
                  <UserRound className="h-11 w-11" strokeWidth={1.6} />
                </div>

                <span className="mt-4 inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-spf-forest shadow-xs">
                  {selectedMember.credential}
                </span>

                <p className="mt-3 text-sm font-medium italic text-gray-400">
                  {selectedMember.name || 'Full Name Coming Soon'}
                </p>
                <h3 className="mt-0.5 text-2xl font-bold text-spf-forest">
                  {selectedMember.role}
                </h3>
              </div>

              {/* Modal Bio Body */}
              <div className="px-8 py-6">
                <p className="text-xs font-bold uppercase tracking-widest text-spf-leaf">
                  Biography
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                  {selectedMember.bio}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-xs text-gray-400">
                    Mundri West County, South Sudan
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(null)}
                    className="rounded-full bg-spf-forest px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-spf-leaf"
                  >
                    Close
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}