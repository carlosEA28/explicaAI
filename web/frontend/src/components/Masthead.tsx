import { Link } from '../lib/Link'
import { BrandMark } from './BrandMark'
import { SearchIcon, UploadIcon } from './Icons'

interface MastheadProps {
  mode: 'library' | 'summary'
  query: string
  onQueryChange: (value: string) => void
  onUploadClick: () => void
}

export function Masthead({ mode, query, onQueryChange, onUploadClick }: MastheadProps) {
  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link className="brand" href="/" aria-label="ExplicaAI, início">
          <BrandMark />
          <span className="brand-name">ExplicaAI</span>
        </Link>

        {mode === 'library' ? (
          <label className="search-field">
            <SearchIcon className="search-icon" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Buscar resumos"
              aria-label="Buscar resumos por título ou participante"
              autoComplete="off"
            />
          </label>
        ) : (
          <Link className="back-link" href="/">
            <span aria-hidden="true">←</span> Biblioteca
          </Link>
        )}

        <button type="button" className="button button-secondary masthead-action" onClick={onUploadClick}>
          <UploadIcon width={17} height={17} />
          Enviar áudio
        </button>
      </div>
    </header>
  )
}
