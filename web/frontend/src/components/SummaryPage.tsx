import { useEffect, useState } from 'react'
import type { Depth, Summary } from '../data/summaries'
import {
  clock,
  depthLabel,
  depthText,
  duration,
  fileSlug,
  longDate,
  participantsLabel,
  summaryMarkdown,
} from '../lib/format'
import { CheckIcon, CopyIcon, DownloadIcon, TrashIcon } from './Icons'
import { StatusMark } from './StatusMark'

interface SummaryPageProps {
  summary: Summary
  onDelete: (id: string) => void
}

const DEPTHS: { id: Depth; label: string; param: string }[] = [
  { id: 'brief', label: 'Breve', param: 'breve' },
  { id: 'medium', label: 'Médio', param: 'medio' },
  { id: 'full', label: 'Conversa inteira', param: 'completa' },
]

function depthFromUrl(): Depth {
  const value = new URLSearchParams(window.location.search).get('camada')
  return DEPTHS.find((item) => item.param === value)?.id ?? 'brief'
}

export function SummaryPage({ summary, onDelete }: SummaryPageProps) {
  const [depth, setDepth] = useState<Depth>(depthFromUrl)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    if (copyState !== 'copied') return
    const timer = window.setTimeout(() => setCopyState('idle'), 2200)
    return () => window.clearTimeout(timer)
  }, [copyState])

  const hasContent =
    depth === 'brief' ? Boolean(summary.brief) : depth === 'medium' ? Boolean(summary.medium) : Boolean(summary.transcript)

  const waiting = summary.status === 'processing'

  function chooseDepth(next: Depth) {
    setDepth(next)
    const entry = DEPTHS.find((item) => item.id === next)
    const url = new URL(window.location.href)
    if (!entry || next === 'brief') {
      url.searchParams.delete('camada')
    } else {
      url.searchParams.set('camada', entry.param)
    }
    if (url.search !== window.location.search) {
      window.history.replaceState({}, '', `${url.pathname}${url.search}`)
    }
  }

  async function copyCurrent() {
    try {
      await navigator.clipboard.writeText(depthText(summary, depth))
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  function downloadCurrent() {
    const markdown = summaryMarkdown(summary, depth)
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${fileSlug(summary.title)}-${depth}.md`
    document.body.append(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="page reading-page">
      <article className="reading">
        <header className="reading-head">
          <div className="reading-meta">
            <time dateTime={summary.createdAt}>
              {longDate(summary.createdAt)} · {clock(summary.createdAt)} · {duration(summary.durationSec)}
            </time>
            <StatusMark status={summary.status} progress={summary.progress} />
          </div>

          <h1>{summary.title}</h1>

          <p className="reading-byline">
            {summary.participants.length} {summary.participants.length === 1 ? 'participante' : 'participantes'} ·{' '}
            {participantsLabel(summary.participants)}
          </p>

          <div className="reading-actions">
            <button
              type="button"
              className="button button-quiet"
              onClick={copyCurrent}
              disabled={!hasContent}
              title={!hasContent ? 'Este resumo ainda está sendo escrito' : undefined}
            >
              {copyState === 'copied' ? (
                <CheckIcon width={17} height={17} />
              ) : (
                <CopyIcon width={17} height={17} />
              )}
              {copyState === 'copied' ? 'Copiado' : copyState === 'error' ? 'Não foi possível copiar' : 'Copiar'}
            </button>
            <button
              type="button"
              className="button button-quiet"
              onClick={downloadCurrent}
              disabled={!hasContent}
              title={!hasContent ? 'Este resumo ainda está sendo escrito' : undefined}
            >
              <DownloadIcon width={17} height={17} />
              Baixar .md
            </button>
            <button
              type="button"
              className="button button-danger"
              onClick={() => setConfirming(true)}
              aria-expanded={confirming}
            >
              <TrashIcon width={17} height={17} />
              Apagar
            </button>
          </div>

          {waiting ? (
            <div className="reading-progress">
              <div className="reading-progress-track">
                <span style={{ width: `${summary.progress ?? 33}%` }} />
              </div>
              <p>{summary.stage ?? 'Processando o áudio'}</p>
            </div>
          ) : null}

          {confirming ? (
            <div className="delete-confirm" role="group" aria-label="Confirmar exclusão do resumo">
              <p>Apagar “{summary.title}” de vez? Não há como desfazer.</p>
              <div className="delete-confirm-actions">
                <button
                  type="button"
                  className="button button-danger-solid"
                  onClick={() => onDelete(summary.id)}
                >
                  Apagar definitivamente
                </button>
                <button type="button" className="button button-quiet" onClick={() => setConfirming(false)}>
                  Cancelar
                </button>
              </div>
            </div>
          ) : null}
        </header>

        <div className="reading-grid">
          <aside className="marginalia" aria-label="Ficha da reunião">
            <h2 className="marginalia-title">Ficha</h2>
            <dl>
              <div>
                <dt>Duração</dt>
                <dd>{duration(summary.durationSec)}</dd>
              </div>
              <div>
                <dt>Gravado em</dt>
                <dd>
                  {longDate(summary.createdAt)}, {clock(summary.createdAt)}
                </dd>
              </div>
              <div>
                <dt>Participantes</dt>
                <dd>{summary.participants.join(', ')}</dd>
              </div>
              <div>
                <dt>Estado</dt>
                <dd>{summary.status === 'ready' ? 'Concluído' : summary.status === 'processing' ? 'Em processamento' : 'Falhou'}</dd>
              </div>
            </dl>
            <p className="marginalia-note">
              Gerado a partir de transcrição automática;
              nomes próprios e termos técnicos podem variar.
            </p>
          </aside>

          <div className="reading-body">
            <div className="depth-switch" role="group" aria-label="Profundidade da leitura">
              {DEPTHS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`depth-option${depth === item.id ? ' is-active' : ''}`}
                  aria-pressed={depth === item.id}
                  onClick={() => chooseDepth(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="depth-content" aria-live="polite">
              {!hasContent ? (
                <div className="writing-state">
                  <p className="writing-title">
                    {depth === 'full'
                      ? 'A transcrição ainda não está pronta.'
                      : `O resumo ${depthLabel(depth).toLowerCase()} está sendo escrito.`}
                  </p>
                  <p>
                    {waiting
                      ? summary.stage ?? 'O áudio está na fila de processamento.'
                      : 'Este resumo não tem essa camada disponível.'}
                  </p>
                  {waiting && summary.transcript ? (
                    <button type="button" className="button button-secondary" onClick={() => chooseDepth('full')}>
                      Ler a conversa inteira
                    </button>
                  ) : null}
                </div>
              ) : depth === 'brief' && summary.brief ? (
                <div className="brief-view">
                  <p className="brief-lede">{summary.brief.lede}</p>
                  <ul className="brief-points">
                    {summary.brief.points.map((point) => (
                      <li key={point}>
                        <span className="point-mark" aria-hidden="true" />
                        <p>{point}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : depth === 'medium' && summary.medium ? (
                <div className="medium-view">
                  <p className="medium-intro">{summary.medium.intro}</p>
                  {summary.medium.sections.map((section) => (
                    <section key={section.heading} className="medium-section">
                      <h2>{section.heading}</h2>
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </section>
                  ))}
                  <section className="decisions">
                    <h2>Decisões</h2>
                    <ul>
                      {summary.medium.decisions.map((decision) => (
                        <li key={decision.text}>
                          <CheckIcon width={18} height={18} />
                          <div>
                            <p>{decision.text}</p>
                            <span>{decision.owner}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              ) : summary.transcript ? (
                <div className="full-view">
                  <p className="transcript-note">Transcrição automática · pode conter imprecisões</p>
                  <ol className="turns">
                    {summary.transcript.map((turn, index) => (
                      <li key={`${turn.time}-${index}`}>
                        <div className="turn-head">
                          <span className="turn-speaker">{turn.speaker}</span>
                          <span className="turn-time">{turn.time}</span>
                        </div>
                        <p>{turn.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </main>
  )
}
