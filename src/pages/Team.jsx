import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  GraduationCap,
  Mail,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react'
import Reveal from '../components/Reveal'

const BOARD_MEMBERS = [
  {
    id: 'richard-mulla',
    name: 'Dr. Richard K. Mulla',
    credential: 'LL Ph.D.',
    role: 'Chairperson of the Board',
    group: 'Board of Directors',
    image: '/team/Dr. Richard Mulla.jpeg',
    framing: 'object-[50%_20%] scale-105 brightness-105 contrast-105',
    bio: 'Serves as Chairperson of the Board of Directors for Sustainable Peace Foundation, supporting institutional oversight, legal/policy alignment, and long-term governance.',
  },
  {
    id: 'nathan-peter-balli',
    name: 'Dr. Nathan Peter Balli',
    credential: 'Ph.D.',
    role: 'Secretary to the Board',
    group: 'Board of Directors',
    image: '/team/Dr. Nathan.jpeg',
    framing: 'object-[50%_22%] scale-105 brightness-105 contrast-105',
    bio: 'Serves as Secretary to the Board of Directors, supporting board documentation, research credibility, and strategic accountability.',
  },
  {
    id: 'light-wilson-aganwa',
    name: 'Mr. Light Wilson Aganwa',
    credential: 'Board Member',
    role: 'Treasurer',
    group: 'Board of Directors',
    image: '/team/LightWilson.jpeg',
    framing: 'object-[50%_24%] scale-100 brightness-100 contrast-105',
    bio: 'Serves as Treasurer on the Board of Directors, supporting financial stewardship, fiduciary oversight, and transparent reporting.',
  },
]

const STAFF_MEMBERS = [
  {
    id: 'hassan-maku',
    name: 'Hassan Maku',
    credential: 'Diploma – NGO Development & Management',
    role: 'Chief Executive Officer (CEO)',
    group: 'Executive Leadership',
    experience: '35 years of experience in NGO & Project Management',
    email: 'Hassan.Maku@SPF-SouthSudan.org',
    image: '/team/Hassan-Maku.jpeg',
    framing: 'object-[50%_20%] scale-105 brightness-100 contrast-105',
    bio: 'Brings 35 years of experience in NGO and project management, conflict-sensitive community mobilization, and multi-stakeholder coordination across Mundri West County and Western Equatoria State.',
  },
  {
    id: 'justin-evaristo-uku',
    name: 'Justin Evaristo Uku',
    credential: 'B.Sc. Accounting & Finance',
    role: 'Finance & Administration Officer',
    group: 'Core Technical Team',
    experience: '10+ years across NGO/CBO finance, accounting & payroll',
    email: 'justinevaristo211@gmail.com',
    image: '/images/Justin.jpg',
    framing: 'object-[50%_20%] scale-105 brightness-100 contrast-105',
    bio: 'Catholic University of South Sudan graduate with hands-on experience in bank reconciliations, grant budgeting, segregated ledger controls, procurement verification, and multi-staff payroll management.',
  },
  {
    id: 'lam-chuol',
    name: 'Lam Kuol Chuol',
    credential: 'BA in Philosophy and Education',
    role: 'Education & Environmental Advocacy Specialist',
    group: 'Core Technical Team',
    experience: "Over 8 years' experience in project management and advocacy",
    image: '/team/Lam Kuol.jpeg',
    framing: 'object-[50%_18%] scale-105 brightness-100 contrast-105',
    bio: 'Leads education outreach and environmental advocacy initiatives, drawing on over 8 years of experience in project management and community engagement.',
  },
]

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function PortraitMedia({
  member,
  sizeClass = 'h-full w-full',
  textClass = 'text-3xl',
}) {
  const [imgError, setImgError] = useState(false)

  if (imgError) {
    return (
      <div
        className={`flex items-center justify-center bg-spf-forest font-bold text-white ${sizeClass} ${textClass}`}
      >
        {getInitials(member.name)}
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden ${sizeClass}`}>
      <img
        src={encodeURI(member.image)}
        alt={`${member.name} — ${member.role}`}
        onError={() => setImgError(true)}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-500 ${member.framing || 'object-top'}`}
      />
      <div
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 58%, rgba(15, 23, 42, 0.14) 100%)',
        }}
        aria-hidden="true"
      />
    </div>
  )
}

function MemberCard({ member, onSelect, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5">
        <div className="flex items-center justify-center border-b border-stone-100 bg-gradient-to-b from-spf-surface via-emerald-50/40 to-stone-100/80 px-6 py-7">
          <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-white bg-stone-200 shadow-md ring-1 ring-spf-forest/15 transition-transform duration-300 group-hover:scale-[1.03]">
            <PortraitMedia member={member} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-spf-forest ring-1 ring-emerald-200/70">
            <GraduationCap className="h-3.5 w-3.5 text-spf-leaf" />
            {member.credential}
          </span>

          <h3 className="mt-4 text-xl font-bold text-spf-forest transition-colors group-hover:text-spf-leaf">
            {member.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-stone-700">
            {member.role}
          </p>

          {member.experience && (
            <p className="mt-2 inline-flex items-start gap-1.5 text-xs text-stone-500">
              <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-spf-leaf" />
              <span>{member.experience}</span>
            </p>
          )}

          <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
            {member.bio}
          </p>

          <button
            type="button"
            onClick={() => onSelect(member)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-spf-forest/20 bg-spf-surface px-4 py-2.5 text-sm font-semibold text-spf-forest transition-colors hover:border-spf-forest hover:bg-spf-forest hover:text-white"
          >
            <span>View Profile</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </article>
    </Reveal>
  )
}

export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null)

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
    <div className="min-h-screen bg-stone-50">
      {/* HEADER */}
      <section className="bg-spf-forest py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to About Us
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-green-200">
            <Users className="h-4 w-4 text-spf-sun" />
            <span>About Us / Our Team</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            Leadership &amp; Core Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-50/90 sm:text-lg">
            Sustainable Peace Foundation is guided by a dedicated Board of
            Directors and experienced practitioners anchored in Mundri West
            County, Western Equatoria State.
          </p>
        </div>
      </section>

      {/* BOARD OF DIRECTORS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-spf-forest" />
            <h2 className="text-2xl font-bold text-spf-forest sm:text-3xl">
              Board of Directors
            </h2>
          </div>
          <p className="mt-2 text-sm text-stone-600 sm:text-base">
            Governance oversight, accountability, and strategic direction.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-7 md:grid-cols-3">
          {BOARD_MEMBERS.map((member, idx) => (
            <MemberCard
              key={member.id}
              member={member}
              delay={idx * 90}
              onSelect={setSelectedMember}
            />
          ))}
        </div>
      </section>

      {/* EXECUTIVE & TECHNICAL STAFF */}
      <section className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-spf-forest" />
              <h2 className="text-2xl font-bold text-spf-forest sm:text-3xl">
                Executive &amp; Technical Staff
              </h2>
            </div>
            <p className="mt-2 text-sm text-stone-600 sm:text-base">
              Field leadership driving operations, financial controls, advocacy,
              and partnerships.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {STAFF_MEMBERS.map((member, idx) => (
              <MemberCard
                key={member.id}
                member={member}
                delay={idx * 90}
                onSelect={setSelectedMember}
              />
            ))}
          </div>

          {/* Footer CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-3xl border border-emerald-200/80 bg-spf-surface p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-spf-forest">
                Want to review our governance framework or connect directly?
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Visit our Governance page or reach out to our team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/governance"
                className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50"
              >
                Governance
              </Link>
              <Link
                to="/contact"
                className="rounded-full bg-spf-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-spf-leaf"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROFILE MODAL */}
      {selectedMember && (
        <div
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-member-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl"
          >
            <div className="relative bg-spf-surface px-8 pb-6 pt-8 text-center">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close profile modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-md">
                <PortraitMedia member={selectedMember} textClass="text-2xl" />
              </div>

              <span className="mt-4 inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-spf-forest shadow-xs">
                {selectedMember.credential}
              </span>

              <h3
                id="team-member-modal-title"
                className="mt-3 text-2xl font-bold text-spf-forest"
              >
                {selectedMember.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-stone-600">
                {selectedMember.role}
              </p>
            </div>

            <div className="px-8 py-6">
              {selectedMember.experience && (
                <p className="text-xs font-semibold uppercase tracking-wider text-spf-leaf">
                  {selectedMember.experience}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-stone-700 sm:text-base">
                {selectedMember.bio}
              </p>

              {selectedMember.email && (
                <a
                  href={`mailto:${selectedMember.email}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-spf-forest hover:underline"
                >
                  <Mail className="h-4 w-4 text-spf-leaf" />
                  {selectedMember.email}
                </a>
              )}

              <div className="mt-7 flex items-center justify-between border-t border-stone-100 pt-5">
                <span className="text-xs text-stone-400">
                  {selectedMember.group}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="rounded-full bg-spf-forest px-5 py-2 text-xs font-semibold text-white hover:bg-spf-leaf"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}