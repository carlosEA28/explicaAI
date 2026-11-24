import type { Summary } from '../data/summaries'

type ApiSummary = { id: string; title: string; createdAt: string; status: string; progress: number; brief: string; medium: string; fullText: string }

export function mapSummary(item: ApiSummary): Summary {
  return {
    id: item.id, title: item.title || 'Áudio em processamento', createdAt: item.createdAt,
    durationSec: 0, participants: [], progress: item.progress,
    status: item.status === 'SUMMARIZED' ? 'ready' : item.status.includes('FAILED') ? 'failed' : 'processing',
    stage: item.status,
    brief: item.brief ? { lede: item.brief, points: [] } : undefined,
    medium: item.medium ? { intro: item.medium, sections: [], decisions: [] } : undefined,
    transcript: item.fullText ? [{ speaker: '', time: '', text: item.fullText }] : undefined,
  }
}

export async function listSummaries(baseUrl: string): Promise<Summary[]> {
  const response = await fetch(`${baseUrl}/summaries`)
  if (!response.ok) throw new Error('Não foi possível carregar os resumos.')
  return ((await response.json()) as ApiSummary[]).map(mapSummary)
}
