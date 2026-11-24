import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LibraryPage } from './components/LibraryPage'
import { Masthead } from './components/Masthead'
import { SummaryPage } from './components/SummaryPage'
import type { Summary } from './data/summaries'
import { listSummaries } from './lib/api'
import { Link } from './lib/Link'
import { navigate, usePathname } from './lib/navigation'

export default function App() {
  const pathname = usePathname()
  const [items, setItems] = useState<Summary[]>([])
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const apiUrl = import.meta.env.VITE_API_URL || `${window.location.protocol}//${window.location.hostname}:8080`
  useEffect(() => {
    listSummaries(apiUrl).then(setItems).catch(() => setNotice('Não foi possível conectar ao servidor.'))
  }, [apiUrl])
  const pendingScroll = useRef(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const match = pathname.match(/^\/resumos\/([^/]+)\/?$/)
  const summary = match ? items.find((item) => item.id === decodeURIComponent(match[1])) : undefined
  const missing = Boolean(match) && !summary

  useLayoutEffect(() => {
    if (pendingScroll.current) {
      pendingScroll.current = false
      document.getElementById('depositar')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname])

  useEffect(() => {
    document.title = summary
      ? `${summary.title} — ExplicaAI`
      : 'ExplicaAI — Biblioteca de reuniões'
  }, [summary])

  function handleUploadClick() {
    if (pathname !== '/') {
      pendingScroll.current = true
      navigate('/')
      return
    }

    document.getElementById('depositar')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    inputRef.current?.click()
  }

  async function handleDelete(id: string) {
    try {
      const response = await fetch(`${apiUrl}/summaries/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error()
    } catch {
      setNotice('Não foi possível apagar o resumo.')
      return
    }
    setItems((current) => current.filter((item) => item.id !== id))
    setNotice('Resumo apagado.')
    navigate('/')
  }

  return (
    <>
      <Masthead
        mode={summary ? 'summary' : 'library'}
        query={query}
        onQueryChange={setQuery}
        onUploadClick={handleUploadClick}
      />

      {summary ? (
        <SummaryPage key={summary.id} summary={summary} onDelete={handleDelete} />
      ) : missing ? (
        <main className="page missing">
          <h1>Esse resumo não está na estante.</h1>
          <p>O link pode estar incompleto ou o resumo foi apagado.</p>
          <Link className="button button-primary" href="/">
            Voltar à biblioteca
          </Link>
        </main>
      ) : (
        <LibraryPage
          summaries={items}
          query={query}
          notice={notice}
          onDismissNotice={() => setNotice(null)}
          onClearQuery={() => setQuery('')}
          inputRef={inputRef}
        />
      )}
    </>
  )
}
