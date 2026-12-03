import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { t } from '../../i18n/t'

interface DataRoomLayoutProps {
  children: ReactNode
  /** Hide the footer when the page manages its own (e.g. fullscreen pitch deck). */
  hideFooter?: boolean
}

const NAV_ITEMS = [
  { href: '/dataroom', labelKey: 'dataroom.nav.dataRoom' as const },
  { href: '/dataroom/pitchdeck', labelKey: 'dataroom.nav.pitchDeck' as const },
  { href: '/dataroom/salesdeck', labelKey: 'dataroom.nav.salesDeck' as const },
]

export default function DataRoomLayout({ children, hideFooter = false }: DataRoomLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const isActive = (href: string) => {
    if (href === '/dataroom') {
      return location.pathname === '/dataroom' || location.pathname.startsWith('/dataroom/docs/')
    }
    return location.pathname === href
  }

  return (
    <div className="luxe-landing min-h-screen font-sans text-platinum selection:bg-white selection:text-black">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-onyx/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/dataroom" className="group flex items-center gap-2.5 shrink-0">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-luxeCyan/40 bg-luxeCyan/10 transition-all group-hover:bg-luxeCyan/20">
              <div className="absolute inset-0.5 rounded-full border border-dashed border-luxeCyan/30" />
              <span className="font-serif text-base font-bold text-luxeCyan transition-colors group-hover:text-platinum">T</span>
            </div>
            <span className="font-serif text-lg font-semibold tracking-tight text-platinum">
              Treazury<span className="text-luxeCyan">.xyz</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-luxeCyan/10 text-luxeCyan'
                      : 'text-silver hover:bg-white/5 hover:text-platinum'
                  }`}
                >
                  {t(item.labelKey)}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://treazury.xyz"
              className="hidden rounded-full border border-white/15 px-3 py-1.5 text-xs font-mono tracking-wider text-silver transition-colors hover:border-luxeCyan/40 hover:text-platinum sm:inline-flex"
            >
              {t('dataroom.nav.backToTreazury')}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg p-2 text-silver transition-colors hover:bg-white/5 hover:text-platinum md:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-onyx/95 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1 p-4">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-luxeCyan/10 text-luxeCyan'
                        : 'text-silver hover:bg-white/5 hover:text-platinum'
                    }`}
                  >
                    {t(item.labelKey)}
                  </Link>
                )
              })}
              <a
                href="https://treazury.xyz"
                className="rounded-lg px-3 py-2 text-sm font-medium text-silver transition-colors hover:bg-white/5 hover:text-platinum"
              >
                {t('dataroom.nav.backToTreazury')}
              </a>
            </nav>
          </div>
        )}
      </header>

      <div className="relative">
        {children}
      </div>

      {!hideFooter && (
        <footer className="border-t border-white/10 bg-black/20">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-luxeCyan/40 bg-luxeCyan/10">
                <div className="absolute inset-0.5 rounded-full border border-dashed border-luxeCyan/30" />
                <span className="font-serif text-sm font-bold text-luxeCyan">T</span>
              </div>
              <span className="font-serif font-semibold text-platinum">
                Treazury<span className="text-luxeCyan">.xyz</span>
              </span>
            </div>
            <p className="text-center text-xs text-silver">
              USDC settlement for cross-border trade services · Non-custodial · Arc
            </p>
            <a
              href="https://treazury.xyz"
              className="text-xs text-silver transition-colors hover:text-luxeCyan"
            >
              treazury.xyz
            </a>
          </div>
        </footer>
      )}
    </div>
  )
}
