import type { Depth, Summary } from '../data/summaries'

const monthShort = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ']

const monthLong = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]

function parse(value: string) {
  return new Date(value)
}

export function dateStamp(value: string) {
  const date = parse(value)
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: monthShort[date.getMonth()],
    year: date.getFullYear(),
  }
}

export function longDate(value: string) {
  const date = parse(value)
  return `${date.getDate()} de ${monthLong[date.getMonth()]} de ${date.getFullYear()}`
}

export function clock(value: string) {
  const date = parse(value)
  return `${String(date.getHours()).padStart(2, '0')}h${String(date.getMinutes()).padStart(2, '0')}`
}

export function duration(seconds: number) {
  const total = Math.round(seconds / 60)
  const hours = Math.floor(total / 60)
  const minutes = total % 60
  if (hours === 0) return `${minutes} min`
  return `${hours} h${minutes > 0 ? ` ${String(minutes).padStart(2, '0')}` : ''}`
}

export function participantsLabel(participants: string[]) {
  if (participants.length <= 2) return participants.join(' e ')
  return `${participants.slice(0, -1).join(', ')} e ${participants[participants.length - 1]}`
}

export function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function depthLabel(depth: Depth) {
  if (depth === 'brief') return 'Breve'
  if (depth === 'medium') return 'Médio'
  return 'Conversa inteira'
}

export function depthText(summary: Summary, depth: Depth) {
  if (depth === 'brief' && summary.brief) {
    return [summary.brief.lede, ...summary.brief.points.map((point) => `— ${point}`)].join('\n\n')
  }

  if (depth === 'medium' && summary.medium) {
    const sections = summary.medium.sections
      .map((section) => `${section.heading}\n\n${section.paragraphs.join('\n\n')}`)
      .join('\n\n')
    const decisions = summary.medium.decisions
      .map((decision) => `— ${decision.text} (${decision.owner})`)
      .join('\n')
    return `${summary.medium.intro}\n\n${sections}\n\nDecisões\n\n${decisions}`
  }

  return (summary.transcript ?? [])
    .map((turn) => `${turn.speaker} (${turn.time})\n${turn.text}`)
    .join('\n\n')
}

export function summaryMarkdown(summary: Summary, depth: Depth) {
  return [
    `# ${summary.title}`,
    '',
    `${longDate(summary.createdAt)} · ${duration(summary.durationSec)} · ${participantsLabel(summary.participants)}`,
    '',
    `## ${depthLabel(depth)}`,
    '',
    depthText(summary, depth),
    '',
    '---',
    'Gerado pelo ExplicaAI a partir da transcrição da reunião.',
  ].join('\n')
}

export function fileSlug(title: string) {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
