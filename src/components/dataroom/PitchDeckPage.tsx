import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, FileText, Maximize2, Minimize2 } from 'lucide-react'
import { t } from '../../i18n/t'
import DataRoomLayout from './DataRoomLayout'
import EmailGate from './EmailGate'

type SlideProps = { isActive: boolean }

function SlideShell({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex h-full w-full flex-col justify-center overflow-y-auto px-4 pt-28 pb-24 sm:px-8 sm:py-12 md:px-16 lg:px-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </div>
  )
}

function Badge({ children, tone = 'cyan' }: { children: React.ReactNode; tone?: 'cyan' | 'red' | 'green' | 'blue' }) {
  const tones = {
    cyan: 'bg-luxeCyan/10 text-luxeCyan border-luxeCyan/20',
    red: 'bg-red-400/10 text-red-300 border-red-400/20',
    green: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
    blue: 'bg-sky-400/10 text-sky-300 border-sky-400/20',
  }
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] ${tones[tone]}`}>
      {children}
    </span>
  )
}

function Slide1(_props: SlideProps) {
  return (
    <SlideShell className="items-center text-center">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex justify-center"><Badge>Treazury</Badge></div>
        <h2 className="mb-6 font-serif text-4xl font-semibold tracking-tight text-platinum sm:text-6xl lg:text-7xl">
          USDC Settlement
          <span className="block text-luxeCyan">for cross-border logistics services</span>
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-silver sm:text-lg">
          The first non-custodial rail for LatAm trade service payments. $80K/mo pipeline. 10x faster than SWIFT.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/dataroom"
            className="inline-flex items-center gap-2 rounded-full bg-luxeCyan px-6 py-3 text-sm font-semibold text-onyx transition-colors hover:bg-icyCyan"
          >
            View Data Room <ChevronRight className="h-4 w-4" />
          </Link>
          <Link
            to="/dataroom"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-platinum transition-colors hover:border-luxeCyan/40 hover:text-luxeCyan"
          >
            <FileText className="h-4 w-4" /> {t('dataroom.nav.dataRoom')}
          </Link>
        </div>
        <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.3em] text-silver/60">
          Treazury.xyz · Non-custodial USDC on Arc · Córdoba, Argentina
        </p>
      </div>
    </SlideShell>
  )
}

function Slide2(_props: SlideProps) {
  const points = [
    { icon: '⏱', title: 'Time-critical', desc: 'Detention, warehousing, and brokerage fees compound while payments are in transit.' },
    { icon: '💸', title: 'Hidden costs', desc: 'SWIFT takes 2–5 days with 2.5–4% FX spread and correspondent fees.' },
    { icon: '🚫', title: 'No alternatives', desc: 'There are no practical digital rails for B2B trade services in LatAm.' },
  ]
  return (
    <SlideShell>
      <div className="mb-6"><Badge tone="red">Problem</Badge></div>
      <h2 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
        Slow, expensive
        <span className="block text-red-300">service payments in LatAm</span>
      </h2>
      <p className="mb-10 max-w-3xl text-base leading-relaxed text-silver sm:text-lg">
        A stuck container costs $200–500/day. SWIFT takes 2–5 days with 2.5–4% spread. Brokers and forwarders need to pay now.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {points.map((p) => (
          <div key={p.title} className="luxe-glass rounded-[1.25rem] p-6">
            <div className="mb-3 text-2xl">{p.icon}</div>
            <h4 className="mb-2 font-serif text-xl font-semibold text-platinum">{p.title}</h4>
            <p className="text-sm leading-relaxed text-silver">{p.desc}</p>
          </div>
        ))}
      </div>
    </SlideShell>
  )
}

function Slide3(_props: SlideProps) {
  const metrics = [
    { label: 'Settlement', value: '~2 hrs', desc: 'vs 2–5 days SWIFT' },
    { label: 'All-in cost', value: '0.5–0.8%', desc: 'vs 2.5–4% spread' },
    { label: 'Custody', value: 'Zero', desc: 'Buyer → Seller direct' },
  ]
  return (
    <SlideShell>
      <div className="mb-6"><Badge tone="green">Solution</Badge></div>
      <h2 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
        Direct USDC settlement
        <span className="block text-emerald-300">buyer → seller in ~2 hours</span>
      </h2>
      <p className="mb-10 max-w-3xl text-base leading-relaxed text-silver sm:text-lg">
        Non-custodial. PaymentRouter + OrderVault on Arc. Automatic fee split. Payment verified on-chain, commercial docs released on paid status.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.label} className="luxe-glass rounded-[1.25rem] p-6 text-center">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-luxeCyan">{m.label}</p>
            <p className="mb-1 font-serif text-4xl font-semibold text-platinum">{m.value}</p>
            <p className="text-sm text-silver">{m.desc}</p>
          </div>
        ))}
      </div>
    </SlideShell>
  )
}

function Slide4(_props: SlideProps) {
  const rows = [
    { corridor: 'MX ↔ US', detail: '3 partners', status: 'Live pilots', tone: 'text-luxeCyan' },
    { corridor: 'MX ↔ CN', detail: '2 partners', status: 'Pilot phase', tone: 'text-luxeCyan' },
    { corridor: 'AR → World', detail: 'Core services wedge', status: 'Revenue', tone: 'text-emerald-300' },
    { corridor: 'Q1 2027', detail: '$500K target', status: 'Projected', tone: 'text-silver' },
  ]
  return (
    <SlideShell>
      <div className="mb-6"><Badge>Traction</Badge></div>
      <h2 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
        Active pipeline
        <span className="block text-luxeCyan">&gt;$80K/mo in services</span>
      </h2>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.corridor} className="luxe-glass flex items-center justify-between gap-4 rounded-[1.25rem] px-5 py-4">
            <div>
              <p className={`font-mono text-xs uppercase tracking-wider ${r.tone}`}>{r.corridor}</p>
              <p className="text-xs text-silver/70">{r.status}</p>
            </div>
            <p className="font-serif text-xl font-semibold text-platinum">{r.detail}</p>
          </div>
        ))}
      </div>
    </SlideShell>
  )
}

function Slide5(_props: SlideProps) {
  return (
    <SlideShell>
      <div className="mb-6"><Badge tone="blue">Market</Badge></div>
      <h2 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
        LatAm TAM
        <span className="block text-sky-300">Trade services B2B</span>
      </h2>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="luxe-glass rounded-[1.25rem] p-6 text-center">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-sky-300">TAM</p>
          <p className="font-serif text-4xl font-semibold text-platinum">$45B</p>
        </div>
        <div className="luxe-glass rounded-[1.25rem] border-luxeCyan/20 p-6 text-center">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-luxeCyan">SAM</p>
          <p className="font-serif text-4xl font-semibold text-platinum">$12B</p>
        </div>
        <div className="luxe-glass rounded-[1.25rem] border-emerald-400/20 p-6 text-center">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300">SOM</p>
          <p className="font-serif text-4xl font-semibold text-platinum">$80M</p>
        </div>
      </div>
      <p className="max-w-3xl text-base leading-relaxed text-silver sm:text-lg">
        LatAm logistics moves $1.2T/year. Trade services represent 15–20% of that flow with no practical digital settlement rails.
      </p>
    </SlideShell>
  )
}

function Slide6(_props: SlideProps) {
  const revenues = [
    { pct: '60%', label: 'Transaction Fees (1.5%)', desc: 'Volume-based, scales with usage' },
    { pct: '25%', label: 'SaaS Platform', desc: 'Monthly per seat / enterprise' },
    { pct: '15%', label: 'Onramp / Offramp', desc: 'Partners and payment infrastructure' },
  ]
  return (
    <SlideShell>
      <div className="mb-6"><Badge>Business Model</Badge></div>
      <h2 className="mb-6 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
        Unit economics
        <span className="block text-luxeCyan">SaaS + transaction fees</span>
      </h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          {revenues.map((r) => (
            <div key={r.label} className="luxe-glass flex items-center gap-4 rounded-[1.25rem] p-4">
              <span className="w-14 shrink-0 font-serif text-2xl font-semibold text-luxeCyan">{r.pct}</span>
              <div>
                <p className="text-sm font-semibold text-platinum">{r.label}</p>
                <p className="text-xs text-silver">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="luxe-glass rounded-[1.25rem] border-luxeCyan/20 p-6">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-luxeCyan">Pre-seed round</p>
          <p className="mb-1 font-serif text-4xl font-semibold text-platinum">$250K</p>
          <p className="mb-4 text-sm text-silver">SAFE · $2.5M cap · 18 months runway</p>
          <p className="text-sm text-silver/80">Minimum check $50K. Built for fast settlement, non-custodial flows, and commercial document release.</p>
        </div>
      </div>
    </SlideShell>
  )
}

function Slide7(_props: SlideProps) {
  const members = [
    { name: 'Ignacio del Corro', role: 'CEO & Founder', desc: 'Product, strategy, partnerships', icon: '🚀' },
    { name: 'Joaquín Cortéz', role: 'CTO', desc: 'Arc, smart contracts, infrastructure', icon: '⚡' },
    { name: 'Matías Calin', role: 'CLO', desc: 'Regulatory, compliance, legal framework', icon: '⚖️' },
  ]
  return (
    <SlideShell className="items-center text-center">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex justify-center"><Badge tone="green">Team</Badge></div>
        <h2 className="mb-10 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
          Founders
          <span className="block text-emerald-300">Deep tech + trade + legal</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {members.map((m) => (
            <div key={m.name} className="luxe-glass rounded-[1.25rem] p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-luxeCyan/20 bg-luxeCyan/10 text-2xl">
                {m.icon}
              </div>
              <h4 className="font-serif text-xl font-semibold text-platinum">{m.name}</h4>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-luxeCyan">{m.role}</p>
              <p className="text-sm text-silver">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  )
}

function Slide8(_props: SlideProps) {
  const useOfFunds = [
    { icon: '🏗️', label: 'Product (40%)', desc: 'PDF export, multi-jurisdiction, mobile' },
    { icon: '📈', label: 'Growth (35%)', desc: 'MX/US sales, Vaca Muerta, partners' },
    { icon: '⚖️', label: 'Legal/Compliance (15%)', desc: 'Licenses, audits, KYC' },
    { icon: '🛡️', label: 'Security (10%)', desc: 'Contract audit, pen-testing' },
  ]
  return (
    <SlideShell>
      <div className="mb-6"><Badge>Ask</Badge></div>
      <h2 className="mb-8 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
        Pre-Seed
        <span className="block text-luxeCyan">$250K · SAFE $2.5M cap</span>
      </h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          {useOfFunds.map((u) => (
            <div key={u.label} className="luxe-glass flex items-center gap-4 rounded-[1.25rem] p-4">
              <span className="text-2xl">{u.icon}</span>
              <div>
                <p className="text-sm font-semibold text-platinum">{u.label}</p>
                <p className="text-xs text-silver">{u.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="luxe-glass rounded-[1.25rem] border-emerald-400/20 p-6">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300">Next milestone</p>
          <p className="font-serif text-2xl font-semibold leading-snug text-platinum">
            Series A: $1.5M · LatAm expansion · Bank partnerships
          </p>
          <p className="mt-4 text-sm text-silver">
            Focused on scaling cross-border service settlement rails where speed, compliance, and non-custodial execution matter.
          </p>
        </div>
      </div>
    </SlideShell>
  )
}

const SLIDES = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8]

export default function PitchDeckPage() {
  const [current, setCurrent] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const total = SLIDES.length

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        setCurrent((c) => Math.min(c + 1, total - 1))
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setCurrent((c) => Math.max(c - 1, 0))
      }
      if (e.key === 'f') setFullscreen((f) => !f)
      if (e.key === 'Escape') setFullscreen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [total])

  const Slide = SLIDES[current]

  const deck = (
    <div className={`relative bg-onyx text-platinum ${fullscreen ? 'h-screen' : 'min-h-[calc(100vh-4rem)]'}`}>
      <div className="absolute inset-0 luxe-dotgrid opacity-40" />
      <div className="relative h-full min-h-[calc(100vh-4rem)]">
        <Slide isActive />

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${i === current ? 'w-8 bg-luxeCyan' : 'w-2.5 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
          disabled={current === 0}
          aria-label={t('dataroom.pitch.prev')}
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/15 bg-onyx/70 p-2 text-silver backdrop-blur transition-colors hover:border-luxeCyan/40 hover:text-luxeCyan disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setCurrent((c) => Math.min(c + 1, total - 1))}
          disabled={current === total - 1}
          aria-label={t('dataroom.pitch.next')}
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/15 bg-onyx/70 p-2 text-silver backdrop-blur transition-colors hover:border-luxeCyan/40 hover:text-luxeCyan disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          aria-label={fullscreen ? t('dataroom.pitch.exitFullscreen') : t('dataroom.pitch.fullscreen')}
          className="absolute right-4 top-4 z-20 rounded-full border border-white/15 bg-onyx/70 p-2 text-silver backdrop-blur transition-colors hover:border-luxeCyan/40 hover:text-luxeCyan sm:right-6 sm:top-6"
        >
          {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
          <div className="h-full bg-luxeCyan transition-all duration-300" style={{ width: `${((current + 1) / total) * 100}%` }} />
        </div>

        <div className="absolute bottom-6 right-4 z-20 font-mono text-[10px] uppercase tracking-wider text-silver/70 sm:right-6">
          {t('dataroom.pitch.slideOf', { current: String(current + 1), total: String(total) })}
        </div>
      </div>
    </div>
  )

  if (fullscreen) {
    return (
      <EmailGate pageName="dataroom">
        <div className="luxe-landing fixed inset-0 z-[100] bg-onyx font-sans">{deck}</div>
      </EmailGate>
    )
  }

  return (
    <DataRoomLayout hideFooter>
      <EmailGate pageName="dataroom">{deck}</EmailGate>
    </DataRoomLayout>
  )
}
