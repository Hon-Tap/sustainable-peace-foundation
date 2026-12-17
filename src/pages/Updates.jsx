import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  FileText,
  Filter,
  MapPin,
  Newspaper,
  Search,
  X,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { spfContent } from '../data/spfContent'
import { isSupabaseConfigured, supabase } from '../services/supabase'

const pillarLabels = {
  biodiversity: 'Biodiversity & Watershed',
  agriculture: 'Climate-Resilient Agriculture',
  science_capacity: 'Applied Science & Capacity',
  policy_partnerships: 'Science–Community–Policy',
}

const fallbackImages = [
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
]

export default function Updates() {
  const [updates, setUpdates] = useState([])
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')
  const [selectedPayam, setSelectedPayam] = useState('all')
  const [selectedPillar, setSelectedPillar] = useState('all')
  const [query, setQuery] = useState('')
  const [activeArticle, setActiveArticle] = useState(null)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return
    }

    let active = true
    async function loadUpdates() {
      const { data, error: fetchError } = await supabase
        .from('program_updates')
        .select(
          'id, title, slug, pillar, payam, summary, body, published_at, created_at'
        )
        .eq('status', 'published')
        .order('published_at', { ascending: false, nullsFirst: false })

      if (!active) return
      if (fetchError) {
        setError('Unable to load field updates right now.')
      } else {
        setUpdates(data || [])
      }
      setLoading(false)
    }

    loadUpdates()
    return () => {
      active = false
    }
  }, [])

  // Close article reader modal with Escape & lock body scroll
  useEffect(() => {
    if (!activeArticle) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveArticle(null)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeArticle])

  const filteredUpdates = useMemo(() => {
    const q = query.trim().toLowerCase()
    return updates.filter((item) => {
      const matchesPayam =
        selectedPayam === 'all' || item.payam === selectedPayam
      const matchesPillar =
        selectedPillar === 'all' || item.pillar === selectedPillar
      const matchesQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.summary?.toLowerCase().includes(q) ||
        item.payam?.toLowerCase().includes(q)
      return matchesPayam && matchesPillar && matchesQuery
    })
  }, [updates, selectedPayam, selectedPillar, query])

  const hasFilters =
    selectedPayam !== 'all' || selectedPillar !== 'all' || query.trim() !== ''

  return (
    <div className="overflow-x-clip bg-white">
      {/* COMPACT EDITORIAL HERO */}
      <section className="relative bg-spf-forest text-white">
        <img
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1800&q=80"
          alt="Field landscape and conservation scenery"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-spf-forest/95 via-spf-forest/90 to-spf-leaf/75" />
        <div className="absolute -right-24 top-8 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20 lg:px-8">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
              <FileText className="h-3.5 w-3.5" />
              News &amp; Field Reports
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Field <span className="text-spf-sun">Updates</span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-green-100 sm:text-lg">
              Updates on conservation activities, farmer field schools, seed
              multiplication, and community forums across Mundri West County[cite: 1].
            </p>
          </Reveal>
        </div>
      </section>

      {/* FLOATING FILTER & SEARCH BAR */}
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={100}>
          <div className="grid gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:p-5 lg:grid-cols-12 lg:items-center">
            {/* Search */}
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search field reports, payams, topics..."
                aria-label="Search field updates"
                className="w-full rounded-xl border border-gray-200 bg-stone-50/60 py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none focus:ring-2 focus:ring-spf-leaf/20"
              />
            </div>

            {/* Payam Filter */}
            <div className="flex items-center gap-2 lg:col-span-3">
              <MapPin className="h-4 w-4 shrink-0 text-spf-leaf" />
              <select
                value={selectedPayam}
                onChange={(e) => setSelectedPayam(e.target.value)}
                aria-label="Filter by payam"
                className="w-full rounded-xl border border-gray-200 bg-stone-50/60 px-3 py-2.5 text-sm font-medium text-gray-800 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none"
              >
                <option value="all">All Payams</option>
                {spfContent.payams.map((payam) => (
                  <option key={payam} value={payam}>
                    {payam}
                  </option>
                ))}
                <option value="County-Wide">County-Wide</option>
              </select>
            </div>

            {/* Pillar Filter */}
            <div className="flex items-center gap-2 lg:col-span-4">
              <Filter className="h-4 w-4 shrink-0 text-spf-leaf" />
              <select
                value={selectedPillar}
                onChange={(e) => setSelectedPillar(e.target.value)}
                aria-label="Filter by strategic pillar"
                className="w-full rounded-xl border border-gray-200 bg-stone-50/60 px-3 py-2.5 text-sm font-medium text-gray-800 transition-colors focus:border-spf-leaf focus:bg-white focus:outline-none"
              >
                <option value="all">All Strategic Pillars</option>
                {Object.entries(pillarLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Reveal>
      </section>

      {/* UPDATES CONTENT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-80 animate-pulse rounded-3xl border border-gray-100 bg-spf-surface p-6"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && updates.length === 0 && (
          <Reveal>
            <div className="rounded-3xl border border-green-100 bg-spf-surface px-6 py-14 text-center shadow-xs">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-spf-forest shadow-xs">
                <Newspaper className="h-7 w-7 text-spf-leaf" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-spf-forest">
                No published updates yet
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-600">
                Field reports from Kotobi, Bangolo, Mundri Central, and Amadi
                Payams will appear here as soon as they are published[cite: 1].
              </p>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-spf-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-spf-leaf"
              >
                <span>Stay Connected With Us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        )}

        {!loading && !error && updates.length > 0 && filteredUpdates.length === 0 && (
          <div className="rounded-3xl border border-gray-200 bg-spf-surface px-6 py-12 text-center">
            <h2 className="text-xl font-bold text-spf-forest">
              No matching updates
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Try clearing your search or selecting a different Payam or pillar.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedPayam('all')
                  setSelectedPillar('all')
                  setQuery('')
                }}
                className="mt-5 rounded-full bg-spf-forest px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-spf-leaf"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {!loading && !error && filteredUpdates.length > 0 && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredUpdates.map((item, idx) => {
              const coverImage = fallbackImages[idx % fallbackImages.length]
              const formattedDate = new Date(
                item.published_at || item.created_at
              ).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })

              return (
                <Reveal key={item.id} delay={idx * 90}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-green-200 hover:shadow-xl">
                    <div className="relative h-48 w-full overflow-hidden">
                      <img
                        src={coverImage}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-spf-forest shadow-xs">
                        <Calendar className="h-3 w-3 text-spf-leaf" />
                        {formattedDate}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {item.payam && (
                          <span className="rounded-full bg-spf-surface px-3 py-0.5 font-semibold text-spf-forest">
                            {item.payam}
                          </span>
                        )}
                        {item.pillar && pillarLabels[item.pillar] && (
                          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-amber-800">
                            {pillarLabels[item.pillar]}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-3 text-xl font-bold leading-snug text-spf-forest">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-600">
                        {item.summary}
                      </p>

                      <div className="mt-5 border-t border-gray-100 pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveArticle({ ...item, coverImage, formattedDate })
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-spf-leaf transition-colors group-hover:text-spf-forest"
                        >
                          <span>Read update</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        )}
      </section>

      {/* CTA SECTION */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-14 text-white shadow-2xl sm:px-14 sm:py-16">
            <img
              src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80"
              alt="Forest conservation canopy"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/92 via-stone-900/85 to-stone-800/75" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-spf-sun/15 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-spf-sun backdrop-blur-sm">
                  Field Collaboration
                </span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Want to learn more about our field activities?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                  Connect with our team in Mundri West County to partner on
                  conservation, climate resilience, or smallholder agriculture[cite: 1].
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-spf-sun px-7 py-3.5 text-sm font-bold text-stone-900 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/programs"
                  className="inline-flex items-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  Explore Programs
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FULL ARTICLE READER MODAL */}
      <div
        onClick={() => setActiveArticle(null)}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs transition-opacity duration-300 ${
          activeArticle
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!activeArticle}
      >
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-white shadow-2xl transition-all duration-300 ${
            activeArticle
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-6 scale-95 opacity-0'
          }`}
        >
          {activeArticle && (
            <>
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={activeArticle.coverImage}
                  alt={activeArticle.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow-sm transition-colors hover:bg-white hover:text-gray-950"
                  aria-label="Close update reader"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {activeArticle.payam && (
                    <span className="rounded-full bg-spf-surface px-3 py-1 font-semibold text-spf-forest">
                      {activeArticle.payam}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-gray-500">
                    <Calendar className="h-3.5 w-3.5 text-spf-leaf" />
                    {activeArticle.formattedDate}
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-bold leading-snug text-spf-forest sm:text-3xl">
                  {activeArticle.title}
                </h2>

                <p className="mt-4 text-sm font-medium leading-relaxed text-gray-700 sm:text-base">
                  {activeArticle.summary}
                </p>

                {activeArticle.body && (
                  <div className="mt-4 space-y-3 border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-700 whitespace-pre-line">
                    {activeArticle.body}
                  </div>
                )}

                <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-xs text-gray-400">
                    {spfContent.name} · Mundri West County[cite: 1]
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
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