import type { SummaryStatus } from '../data/summaries'

interface StatusMarkProps {
  status: SummaryStatus
  progress?: number
  compact?: boolean
}

export function StatusMark({ status, progress, compact = false }: StatusMarkProps) {
  if (status === 'ready') {
    return (
      <span className="status status-ready">
        <span className="status-dot" aria-hidden="true" />
        {compact ? 'Pronto' : 'Concluído'}
      </span>
    )
  }

  if (status === 'processing') {
    return (
      <span className="status status-processing">
        <span className="status-dot" aria-hidden="true" />
        Processando{!compact && typeof progress === 'number' ? ` ${progress}%` : ''}
      </span>
    )
  }

  return (
    <span className="status status-failed">
      <span className="status-dot" aria-hidden="true" />
      Falhou
    </span>
  )
}
