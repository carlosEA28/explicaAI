import { useMemo, useState } from 'react'
import type { RefObject } from 'react'
import type { Summary } from '../data/summaries'
import { dateStamp, duration, participantsLabel } from '../lib/format'
import { Link } from '../lib/Link'
import { ArrowIcon, CloseIcon } from './Icons'
import { StatusMark } from './StatusMark'
import { UploadBand } from './UploadBand'

type Filter = 'all' | 'ready' | 'processing'

interface LibraryPageProps {
  summaries: Summary[]
  query: string
  notice: string | null
  onDismissNotice: () => void
  onClearQuery: () => void
  inputRef: RefObject<HTMLInputElement | null>
}

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'ready', label: 'Prontos' },
  { id: 'processing', label: 'Em processamento' },
]

export function LibraryPage({
  summaries,
  query,
  notice,
  onDismissNotice,
  onClearQuery,
  inputRef,
}: LibraryPageProps) {
  const [filter, setFilter] = useState<Filter>('all')

  const counts = useMemo(
    () => ({
      all: summaries.length,
      ready: summaries.filter((item) => item.status === 'ready').length,
      processing: summaries.filter((item) => item.status === 'processing').length,
    }),
    [summaries],
  )

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return summaries.filter((summary) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'ready' && summary.status === 'ready') ||
        (filter === 'processing' && summary.status === 'processing')
      if (!matchesFilter) return false
      if (!term) return true
      return (
        summary.title.toLowerCase().includes(term) ||
        summary.participants.some((person) => person.toLowerCase().includes(term))
      )
    })
  }, [filter, query, summaries])

  const filtered = query.trim().length > 0 || filter !== 'all'
  const countLabel = filtered
    ? `${visible.length} de ${counts.all} ${counts.all === 1 ? 'entrada' : 'entradas'}`
    : `${counts.all} ${counts.all === 1 ? 'entrada' : 'entradas'}`

  return (
    <main id="library" className="page">
      <section className="library-intro" id="library-intro">
        <h1>A sua biblioteca de reuniões.</h1>
        <p className="library-deck">
          Cada áudio vira uma entrada. Abra pelo resumo breve, pelo resumo médio ou pela conversa
          inteira — sem pedir licença para a próxima camada.
        </p>
      </section>

      <UploadBand inputRef={inputRef} />

      {notice ? (
        <div className="notice" role="status">
          <span>{notice}</span>
          <button type="button" className="notice-close" onClick={onDismissNotice}>
            <CloseIcon width={16} height={16} />
            <span className="visually-hidden">Fechar aviso</span>
          </button>
        </div>
      ) : null}

      <section className="index" aria-labelledby="index-title">
        <header className="index-head">
          <div className="index-title-group">
            <h2 id="index-title">Índice</h2>
            <span className="index-count">{countLabel}</span>
          </div>
          <div className="filters" role="group" aria-label="Filtrar resumos por estado">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter${filter === item.id ? ' is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className="filter-count">{counts[item.id]}</span>
              </button>
            ))}
          </div>
        </header>

        {visible.length > 0 ? (
          <ol className="entries">
            {visible.map((summary) => {
              const stamp = dateStamp(summary.createdAt)
              return (
                <li key={summary.id}>
                  <Link className="entry" href={`/resumos/${summary.id}`}>
                    <time className="entry-date" dateTime={summary.createdAt}>
                      <span className="entry-day">{stamp.day}</span>
                      <span className="entry-month">{stamp.month}</span>
                    </time>

                    <div className="entry-body">
                      <h3 className="entry-title">{summary.title}</h3>
                      <p className="entry-meta">
                        {duration(summary.durationSec)}
                        <span className="meta-dot" aria-hidden="true">·</span>
                        {participantsLabel(summary.participants)}
                        <span className="meta-dot" aria-hidden="true">·</span>
                        {summary.status === 'processing'
                          ? 'transcrição pronta, resumo em preparação'
                          : 'breve, médio e conversa inteira'}
                      </p>
                      {summary.status === 'processing' ? (
                        <div className="entry-progress">
                          <div className="entry-progress-track">
                            <span style={{ width: `${summary.progress ?? 33}%` }} />
                          </div>
                          <span className="entry-stage">{summary.stage}</span>
                        </div>
                      ) : null}
                    </div>

                    <div className="entry-side">
                      <StatusMark status={summary.status} progress={summary.progress} compact />
                      <ArrowIcon className="entry-arrow" width={18} height={18} />
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>
        ) : (
          <div className="empty">
            <p>
              {query.trim()
                ? `Nada encontrado para “${query.trim()}”.`
                : 'Nenhum resumo neste estado por enquanto.'}
            </p>
            <button
              type="button"
              className="button button-quiet"
              onClick={() => {
                if (query.trim()) onClearQuery()
                else setFilter('all')
              }}
            >
              {query.trim() ? 'Limpar busca' : 'Ver todas as entradas'}
            </button>
          </div>
        )}
      </section>

      <footer className="page-footer">
        <span>ExplicaAI · transcrição Whisper · resumo ChatGPT</span>
        <span>Sua biblioteca de reuniões</span>
      </footer>
    </main>
  )
}
