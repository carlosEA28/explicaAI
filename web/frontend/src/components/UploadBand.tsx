import { useEffect, useRef, useState } from 'react'
import type { DragEvent, RefObject } from 'react'
import { UploadIcon } from './Icons'
import { Waveform } from './Waveform'

const ACCEPTED = ['.mp3', '.mp4', '.mpeg', '.mpga', '.wav', '.m4a', '.webm']
const STAGES = ['Recebido', 'Transcrito', 'Resumido']
const GERUNDS = ['recebendo', 'transcrevendo', 'resumindo']

type Phase = 'idle' | 'uploading' | 'done' | 'error'

interface UploadBandProps {
  inputRef: RefObject<HTMLInputElement | null>
}

function extensionOf(name: string) {
  const index = name.lastIndexOf('.')
  return index === -1 ? '' : name.slice(index).toLowerCase()
}

export function UploadBand({ inputRef }: UploadBandProps) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [fileName, setFileName] = useState('')
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')
  const timers = useRef<number[]>([])

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  function clearTimers() {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
  }

  function reset() {
    clearTimers()
    setPhase('idle')
    setProgress(0)
    setStage(0)
    setFileName('')
    setError('')
  }

  function start(file: File) {
    const extension = extensionOf(file.name)
    if (!ACCEPTED.includes(extension)) {
      clearTimers()
      setPhase('error')
      setFileName(file.name)
      setProgress(0)
      setError('Formato não aceito. Use mp3, m4a, wav, webm, mp4, mpeg ou mpga.')
      return
    }

    clearTimers()
    setError('')
    setFileName(file.name)
    setPhase('uploading')
    setProgress(6)
    setStage(0)

    const form = new FormData()
    form.append('file', file)
    fetch(`${import.meta.env.VITE_API_URL || `${window.location.protocol}//${window.location.hostname}:8080`}/upload`, { method: 'POST', body: form })
      .then(async (response) => {
        if (!response.ok) {
          const body = await response.json().catch(() => ({}))
          throw new Error(body.message || 'Não foi possível enviar o áudio.')
        }
        setProgress(100)
        setPhase('done')
      })
      .catch((err: Error) => { setError(err.message); setPhase('error') })
  }

  function handleFiles(files: FileList | null) {
    const file = files?.[0]
    if (file) start(file)
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault()
    setDragging(false)
    handleFiles(event.dataTransfer.files)
  }

  const busy = phase === 'uploading'

  return (
    <section
      id="depositar"
      className={`acquisition${dragging ? ' is-dragging' : ''}${phase === 'error' ? ' has-error' : ''}`}
      aria-labelledby="acquisition-title"
      onDragOver={(event) => {
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false)
      }}
      onDrop={handleDrop}
    >
      <div className="acquisition-copy">
        <div className="acquisition-text">
          {phase === 'error' ? (
            <>
              <h2 id="acquisition-title">Esse arquivo não abre.</h2>
              <p className="acquisition-sub">{error}</p>
            </>
          ) : phase === 'done' ? (
            <>
              <h2 id="acquisition-title">Chegou.</h2>
              <p className="acquisition-sub">
                Áudio enviado ao servidor.
              </p>
            </>
          ) : phase === 'uploading' ? (
            <>
              <h2 id="acquisition-title" className="acquisition-file" title={fileName}>
                {fileName}
              </h2>
              <p className="acquisition-sub">
                {stage < STAGES.length
                  ? `Etapa ${stage + 1} de 3 — ${GERUNDS[stage]}`
                  : 'Quase lá.'}
              </p>
            </>
          ) : (
            <>
              <h2 id="acquisition-title">Traga uma reunião para a estante.</h2>
              <p className="acquisition-sub">
                Arraste um arquivo de áudio ou escolha no computador. A reunião volta em três
                profundidades, prontas para ler.
              </p>
            </>
          )}
        </div>

        <div className="acquisition-actions">
          {phase === 'uploading' ? (
            <span>Enviando arquivo…</span>
          ) : phase === 'done' ? (
            <button type="button" className="button button-secondary" onClick={reset}>
              Enviar outro áudio
            </button>
          ) : (
            <button
              type="button"
              className="button button-primary"
              onClick={() => inputRef.current?.click()}
            >
              <UploadIcon width={17} height={17} />
              {phase === 'error' ? 'Escolher outro arquivo' : 'Escolher arquivo'}
            </button>
          )}
          <span className="acquisition-hint">
            {phase === 'uploading' ? (
              <span className="acquisition-count">{progress}%</span>
            ) : (
              'ou arraste para esta faixa'
            )}
          </span>
        </div>

        <p className="demo-note">
          Envio de áudio
        </p>

        <input
          ref={inputRef}
          id="audio-file"
          className="visually-hidden"
          type="file"
          accept={ACCEPTED.join(',')}
          onChange={(event) => {
            handleFiles(event.target.files)
            event.target.value = ''
          }}
          tabIndex={-1}
        />
      </div>

      <div className="acquisition-visual">
        <Waveform
          progress={phase === 'idle' || phase === 'error' ? null : progress}
          dragging={dragging}
          busy={busy}
        />
        {phase === 'uploading' || phase === 'done' ? (
          <ol className="stage-track" aria-label="Etapas do processamento">
            {STAGES.map((label, index) => {
              const state = index < stage ? 'is-done' : index === stage && phase !== 'done' ? 'is-active' : ''
              return (
                <li key={label} className={state}>
                  <span className="stage-dot" aria-hidden="true" />
                  {label}
                </li>
              )
            })}
          </ol>
        ) : (
          <p className="formats">mp3 · m4a · wav · webm · mp4 · mpeg · mpga</p>
        )}
        <p className="visually-hidden" aria-live="polite">
          {phase === 'uploading'
            ? `Enviando ${fileName}. Etapa ${Math.min(stage + 1, 3)} de 3: ${GERUNDS[Math.min(stage, 2)]}. ${progress}% concluído.`
            : phase === 'done'
              ? 'Áudio enviado.'
              : ''}
        </p>
      </div>
    </section>
  )
}
