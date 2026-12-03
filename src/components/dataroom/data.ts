/**
 * Data Room shared metadata and helpers.
 * Source of truth for document list is /data-room/manifest.json at runtime;
 * labels/icons here are presentation-only.
 */

export interface DocumentMeta {
  title: string
  document: string
  project: string
  version: string
  lastModified: string
  lastEditor: string
  status: string
}

export interface DataRoomFile {
  filename: string
  meta: DocumentMeta
  content: string
}

export interface DataRoomManifest {
  files: string[]
  languages?: string[]
  version?: string
  lastUpdated?: string
}

export const DOC_LABELS: Record<string, string> = {
  ValueProposition: 'Value Proposition',
  Problem: 'Problem',
  Product: 'Product',
  Team: 'Team',
  MarketSize: 'Market Size',
  Competitors: 'Competitors',
  GoToMarket: 'Go to Market',
  BusinessModel: 'Business Model',
  LegalFramework: 'Legal Framework',
  Traction: 'Traction',
  'Pre-Seed': 'Pre-Seed',
  FAQ: 'FAQ',
}

export const DOC_ICONS: Record<string, string> = {
  ValueProposition: '01',
  Problem: '02',
  Product: '03',
  Team: '04',
  MarketSize: '05',
  Competitors: '06',
  GoToMarket: '07',
  BusinessModel: '08',
  LegalFramework: '09',
  Traction: '10',
  'Pre-Seed': '11',
  FAQ: '12',
}

export function parseFrontmatter(text: string): { meta: DocumentMeta; content: string } | null {
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return null
  const metaText = match[1]
  const content = match[2]
  const meta: DocumentMeta = {
    title: '',
    document: '',
    project: '',
    version: '',
    lastModified: '',
    lastEditor: '',
    status: '',
  }
  for (const line of metaText.split('\n')) {
    const [key, ...valueParts] = line.split(':')
    if (!key || valueParts.length === 0) continue
    const k = key.trim()
    const value = valueParts.join(':').trim().replace(/^["']|["']$/g, '')
    if (k in meta) {
      ;(meta as unknown as Record<string, string>)[k] = value
    }
  }
  return { meta, content }
}

export async function loadDataRoomFiles(): Promise<DataRoomFile[]> {
  const manifestResponse = await fetch('/data-room/manifest.json')
  if (!manifestResponse.ok) throw new Error('Failed to load data room manifest')
  const manifest = (await manifestResponse.json()) as DataRoomManifest

  const loaded: DataRoomFile[] = []
  for (const filename of manifest.files) {
    try {
      const response = await fetch(`/data-room/${filename}.md`)
      if (!response.ok) continue
      const text = await response.text()
      const parsed = parseFrontmatter(text)
      if (!parsed) continue
      loaded.push({ filename, meta: parsed.meta, content: parsed.content })
    } catch {
      // Skip unreadable docs; the gallery shows what loaded.
    }
  }
  return loaded
}
