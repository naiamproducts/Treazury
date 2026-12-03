import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, User } from 'lucide-react'
import { t } from '../../i18n/t'
import DataRoomLayout from './DataRoomLayout'
import EmailGate from './EmailGate'
import { DOC_ICONS, DOC_LABELS, loadDataRoomFiles, type DataRoomFile } from './data'

export default function DataRoomHub() {
  const [files, setFiles] = useState<DataRoomFile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    void loadDataRoomFiles()
      .then((loaded) => {
        if (mounted) setFiles(loaded)
      })
      .catch((e: unknown) => {
        if (mounted) setError(e instanceof Error ? e.message : 'Failed to load data room')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  const lastUpdated = files[0]?.meta.lastModified ?? '—'

  return (
    <DataRoomLayout>
      <EmailGate pageName="dataroom">
        <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-luxeCyan">
              {t('dataroom.hub.eyebrow')}
            </p>
            <h1 className="mb-4 font-serif text-4xl font-semibold tracking-tight text-platinum sm:text-5xl md:text-6xl">
              {t('dataroom.hub.title')}
            </h1>
            <p className="text-base leading-relaxed text-silver sm:text-lg">
              {t('dataroom.hub.subtitle')}
            </p>
          </div>

          {loading && (
            <div className="luxe-glass rounded-[2rem] p-10 text-center text-silver">
              {t('dataroom.doc.loading')}
            </div>
          )}

          {error && !loading && (
            <div className="luxe-glass rounded-[2rem] border border-red-400/20 p-10 text-center text-red-300">
              {error}
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="mb-6 flex items-center gap-3">
                <h2 className="font-serif text-2xl font-semibold text-platinum">
                  {t('dataroom.hub.documents')}
                </h2>
                <span className="luxe-glass-pill rounded-full px-3 py-1 text-xs font-mono text-luxeCyan">
                  {files.length}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {files.map((file) => {
                  const label = DOC_LABELS[file.filename] ?? file.filename
                  const icon = DOC_ICONS[file.filename] ?? '·'
                  const title = file.meta.title || label
                  return (
                    <Link
                      key={file.filename}
                      to={`/dataroom/docs/${file.filename}`}
                      className="luxe-glass group rounded-[1.5rem] p-6 transition-all hover:border-luxeCyan/30 hover:bg-white/[0.04]"
                    >
                      <div className="mb-4 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-luxeCyan/20 bg-luxeCyan/10 font-mono text-xs text-luxeCyan">
                            {icon}
                          </span>
                          <div>
                            <p className="text-[11px] font-mono uppercase tracking-wider text-silver/80">
                              {label}
                            </p>
                            <h3 className="font-serif text-xl font-semibold leading-tight text-platinum transition-colors group-hover:text-luxeCyan">
                              {title}
                            </h3>
                          </div>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-silver/60 transition-all group-hover:translate-x-0.5 group-hover:text-luxeCyan" />
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-silver/80">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={12} />
                          {file.meta.lastModified || '—'}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <User size={12} />
                          {file.meta.lastEditor || '—'}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-2">
                        {file.meta.version && (
                          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-silver">
                            {t('dataroom.doc.version', { version: file.meta.version })}
                          </span>
                        )}
                        {file.meta.status && (
                          <span className="rounded-full border border-luxeCyan/20 bg-luxeCyan/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-luxeCyan">
                            {file.meta.status}
                          </span>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>

              <p className="mt-10 text-center text-xs text-silver/70">
                {t('dataroom.hub.lastUpdated', { date: lastUpdated })}
              </p>
            </>
          )}
        </main>
      </EmailGate>
    </DataRoomLayout>
  )
}
