import { useEffect, useState, type ReactNode } from 'react'
import { Mail, Loader2, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { t } from '../../i18n/t'

interface EmailGateProps {
  children: ReactNode
  pageName: string
}

const ACCESS_TTL_MS = 30 * 24 * 60 * 60 * 1000

export default function EmailGate({ children, pageName }: EmailGateProps) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [hasAccess, setHasAccess] = useState(false)

  const storageKey = `treazury_dataroom_access_${pageName}`

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return
    try {
      const data = JSON.parse(saved) as { email?: string; timestamp?: number }
      if (data.email && data.timestamp && data.timestamp > Date.now() - ACCESS_TTL_MS) {
        setHasAccess(true)
        setEmail(data.email)
      }
    } catch {
      localStorage.removeItem(storageKey)
    }
  }, [storageKey])

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateEmail(email)) {
      toast.error(t('dataroom.gate.error.invalidEmail'))
      return
    }
    setLoading(true)
    try {
      // Lightweight client-side gate; no backend capture in this iteration.
      await new Promise((resolve) => setTimeout(resolve, 500))
      localStorage.setItem(storageKey, JSON.stringify({ email, timestamp: Date.now() }))
      setHasAccess(true)
      toast.success(t('dataroom.gate.success'))
    } catch {
      toast.error(t('dataroom.gate.error.generic'))
    } finally {
      setLoading(false)
    }
  }

  if (hasAccess) return <>{children}</>

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="luxe-glass w-full max-w-md rounded-[2rem] p-8 sm:p-10">
        <div className="mb-6 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-luxeCyan/20 bg-luxeCyan/10">
            <Mail className="h-7 w-7 text-luxeCyan" />
          </div>
        </div>
        <h1 className="mb-2 text-center font-serif text-3xl font-semibold text-platinum">
          {t('dataroom.gate.title')}
        </h1>
        <p className="mb-8 text-center text-sm leading-relaxed text-silver">
          {t('dataroom.gate.subtitle')}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-2 block text-xs font-mono uppercase tracking-wider text-silver">
              {t('dataroom.gate.emailLabel')}
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('dataroom.gate.emailPlaceholder')}
              autoComplete="email"
              autoFocus
              disabled={loading}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-platinum placeholder:text-silver/60 outline-none transition-colors focus:border-luxeCyan/50 focus:ring-1 focus:ring-luxeCyan/30 disabled:opacity-60"
            />
          </label>

          <button
            type="submit"
            disabled={loading || !email}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-luxeCyan px-4 py-3 text-sm font-semibold text-onyx transition-all hover:bg-icyCyan disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {t('dataroom.gate.submitting')}
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                {t('dataroom.gate.submit')}
              </>
            )}
          </button>

          <p className="text-center text-[11px] leading-relaxed text-silver/70">
            {t('dataroom.gate.note')}
          </p>
        </form>
      </div>
    </div>
  )
}
