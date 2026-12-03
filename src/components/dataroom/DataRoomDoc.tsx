import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, List } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { t } from '../../i18n/t'
import DataRoomLayout from './DataRoomLayout'
import EmailGate from './EmailGate'
import { DOC_LABELS, loadDataRoomFiles, type DataRoomFile } from './data'

type Heading = { level: number; text: string; id: string }

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = []
  for (const line of markdown.split('\n')) {
    const match = line.match(/^(#{1,4})\s+(.+)$/)
    if (!match) continue
    const text = match[2].trim()
    headings.push({ level: match[1].length, text, id: slugify(text) })
  }
  return headings
}

function headingText(children: ReactNode): string {
  if (typeof children === 'string') return children
  if (Array.isArray(children)) return children.map(headingText).join('')
  if (children && typeof children === 'object' && 'props' in children) {
    const props = (children as { props?: { children?: ReactNode } }).props
    return headingText(props?.children)
  }
  return ''
}

const markdownComponents = {
  h1: ({ children }: { children?: ReactNode }) => {
    const id = slugify(headingText(children))
    return (
      <h1 id={id} className="mt-10 mb-4 scroll-mt-24 font-serif text-3xl font-semibold tracking-tight text-platinum first:mt-0 sm:text-4xl">
        {children}
      </h1>
    )
  },
  h2: ({ children }: { children?: ReactNode }) => {
    const id = slugify(headingText(children))
    return (
      <h2 id={id} className="mt-10 mb-4 scroll-mt-24 border-b border-white/10 pb-3 font-serif text-2xl font-semibold tracking-tight text-platinum sm:text-3xl">
        {children}
      </h2>
    )
  },
  h3: ({ children }: { children?: ReactNode }) => {
    const id = slugify(headingText(children))
    return (
      <h3 id={id} className="mt-8 mb-3 scroll-mt-24 font-serif text-xl font-semibold text-luxeCyan sm:text-2xl">
        {children}
      </h3>
    )
  },
  h4: ({ children }: { children?: ReactNode }) => {
    const id = slugify(headingText(children))
    return (
      <h4 id={id} className="mt-6 mb-2 scroll-mt-24 font-serif text-lg font-semibold text-platinum">
        {children}
      </h4>
    )
  },
  p: ({ children }: { children?: ReactNode }) => (
    <p className="mb-4 leading-relaxed text-silver">{children}</p>
  ),
  strong: ({ children }: { children?: ReactNode }) => (
    <strong className="font-semibold text-platinum">{children}</strong>
  ),
  em: ({ children }: { children?: ReactNode }) => <em className="italic text-platinum/90">{children}</em>,
  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="mb-4 list-disc space-y-2 pl-5 text-silver">{children}</ul>
  ),
  ol: ({ children }: { children?: ReactNode }) => (
    <ol className="mb-4 list-decimal space-y-2 pl-5 text-silver">{children}</ol>
  ),
  li: ({ children }: { children?: ReactNode }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="my-4 border-l-2 border-luxeCyan/50 pl-4 italic text-platinum/80">{children}</blockquote>
  ),
  a: ({ href, children }: { href?: string; children?: ReactNode }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-luxeCyan underline decoration-luxeCyan/30 underline-offset-4 transition-colors hover:text-icyCyan"
    >
      {children}
    </a>
  ),
  code: ({ children, className }: { children?: ReactNode; className?: string }) => {
    const isBlock = typeof className === 'string' && className.includes('language-')
    if (isBlock) {
      return <code className="block overflow-x-auto p-4 font-mono text-sm text-platinum/90">{children}</code>
    }
    return (
      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-icyCyan">{children}</code>
    )
  },
  pre: ({ children }: { children?: ReactNode }) => (
    <pre className="my-4 overflow-x-auto rounded-xl border border-white/10 bg-black/30">{children}</pre>
  ),
  table: ({ children }: { children?: ReactNode }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }: { children?: ReactNode }) => (
    <thead className="bg-luxeCyan/10 text-left">{children}</thead>
  ),
  tbody: ({ children }: { children?: ReactNode }) => <tbody className="divide-y divide-white/10">{children}</tbody>,
  tr: ({ children }: { children?: ReactNode }) => <tr className="transition-colors hover:bg-white/[0.03]">{children}</tr>,
  th: ({ children }: { children?: ReactNode }) => (
    <th className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-luxeCyan">{children}</th>
  ),
  td: ({ children }: { children?: ReactNode }) => <td className="px-4 py-3 text-silver">{children}</td>,
  hr: () => <hr className="my-8 border-white/10" />,
}

export default function DataRoomDoc() {
  const { documentId } = useParams<{ documentId: string }>()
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
        if (mounted) setError(e instanceof Error ? e.message : 'Failed to load document')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [documentId])

  const selected = useMemo(() => files.find((f) => f.filename === documentId) ?? null, [files, documentId])
  const headings = useMemo(() => (selected ? extractHeadings(selected.content) : []), [selected])

  return (
    <DataRoomLayout>
      <EmailGate pageName="dataroom">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          {loading && (
            <div className="luxe-glass rounded-[2rem] p-10 text-center text-silver">{t('dataroom.doc.loading')}</div>
          )}

          {!loading && (error || !selected) && (
            <div className="luxe-glass rounded-[2rem] p-10 text-center">
              <p className="mb-4 text-silver">{error ?? t('dataroom.doc.notFound')}</p>
              <Link
                to="/dataroom"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-platinum transition-colors hover:border-luxeCyan/40 hover:text-luxeCyan"
              >
                <ArrowLeft size={16} /> {t('dataroom.doc.back')}
              </Link>
            </div>
          )}

          {!loading && !error && selected && (
            <div className="flex gap-8">
              <aside className="hidden w-64 shrink-0 lg:block">
                <div className="sticky top-24">
                  <Link
                    to="/dataroom"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-silver transition-colors hover:text-luxeCyan"
                  >
                    <ArrowLeft size={16} /> {t('dataroom.doc.back')}
                  </Link>

                  <h3 className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-luxeCyan">
                    <BookOpen size={14} /> {t('dataroom.doc.contents')}
                  </h3>
                  <nav className="space-y-1">
                    {files.map((file) => {
                      const active = file.filename === selected.filename
                      const label = DOC_LABELS[file.filename] ?? file.filename
                      return (
                        <Link
                          key={file.filename}
                          to={`/dataroom/docs/${file.filename}`}
                          className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                            active
                              ? 'bg-luxeCyan/10 text-luxeCyan'
                              : 'text-silver hover:bg-white/5 hover:text-platinum'
                          }`}
                        >
                          {label}
                        </Link>
                      )
                    })}
                  </nav>
                </div>
              </aside>

              <main className="min-w-0 flex-1">
                <div className="mb-6 lg:hidden">
                  <Link
                    to="/dataroom"
                    className="inline-flex items-center gap-2 text-sm text-silver transition-colors hover:text-luxeCyan"
                  >
                    <ArrowLeft size={16} /> {t('dataroom.doc.back')}
                  </Link>
                </div>

                <header className="mb-8 border-b border-white/10 pb-8">
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-luxeCyan">
                    {DOC_LABELS[selected.filename] ?? selected.filename}
                  </p>
                  <h1 className="mb-3 font-serif text-3xl font-semibold tracking-tight text-platinum sm:text-4xl">
                    {selected.meta.title || DOC_LABELS[selected.filename] || selected.filename}
                  </h1>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-silver/80">
                    {selected.meta.version && (
                      <span>{t('dataroom.doc.version', { version: selected.meta.version })}</span>
                    )}
                    {selected.meta.lastModified && <span>{selected.meta.lastModified}</span>}
                    {selected.meta.lastEditor && <span>{selected.meta.lastEditor}</span>}
                    {selected.meta.status && (
                      <span className="rounded-full border border-luxeCyan/20 bg-luxeCyan/10 px-2 py-0.5 font-mono uppercase tracking-wider text-luxeCyan">
                        {selected.meta.status}
                      </span>
                    )}
                  </div>
                </header>

                <article className="max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                    {selected.content}
                  </ReactMarkdown>
                </article>
              </main>

              <aside className="hidden w-56 shrink-0 xl:block">
                <div className="sticky top-24">
                  <h3 className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-luxeCyan">
                    <List size={14} /> {t('dataroom.doc.onThisPage')}
                  </h3>
                  <nav className="space-y-1">
                    {headings.map((heading, idx) => (
                      <a
                        key={`${heading.id}-${idx}`}
                        href={`#${heading.id}`}
                        className={`block text-sm transition-colors hover:text-luxeCyan ${
                          heading.level === 1
                            ? 'text-platinum'
                            : heading.level === 2
                              ? 'pl-2 text-silver'
                              : heading.level === 3
                                ? 'pl-4 text-silver/80'
                                : 'pl-6 text-silver/70'
                        }`}
                        onClick={(e) => {
                          e.preventDefault()
                          document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }}
                      >
                        {heading.text}
                      </a>
                    ))}
                  </nav>
                </div>
              </aside>
            </div>
          )}
        </div>
      </EmailGate>
    </DataRoomLayout>
  )
}
