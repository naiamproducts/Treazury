import { Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'
import { t } from '../../i18n/t'
import DataRoomLayout from './DataRoomLayout'
import EmailGate from './EmailGate'

export default function SalesDeckPage() {
  return (
    <DataRoomLayout>
      <EmailGate pageName="dataroom">
        <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-luxeCyan/20 bg-luxeCyan/10">
            <FileText className="h-8 w-8 text-luxeCyan" />
          </div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.35em] text-luxeCyan">
            {t('dataroom.nav.salesDeck')}
          </p>
          <h1 className="mb-4 font-serif text-4xl font-semibold tracking-tight text-platinum sm:text-5xl">
            {t('dataroom.sales.title')}
          </h1>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-silver">
            {t('dataroom.sales.subtitle')}
          </p>
          <Link
            to="/dataroom"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-platinum transition-colors hover:border-luxeCyan/40 hover:text-luxeCyan"
          >
            <ArrowLeft className="h-4 w-4" /> {t('dataroom.sales.back')}
          </Link>
        </main>
      </EmailGate>
    </DataRoomLayout>
  )
}
