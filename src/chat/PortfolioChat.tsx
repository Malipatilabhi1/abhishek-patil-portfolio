import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ArrowIcon, BriefcaseIcon, ChatIcon, ClockIcon, CloseIcon, FrontendIcon, LayersIcon } from '../icons'
import { answerQuestion, type PortfolioAnswer } from './portfolioAnswers'
import './portfolio-chat.css'

const suggestions = [
  { label: 'Years of experience', question: 'How many years of experience does Abhishek have?', icon: BriefcaseIcon },
  { label: 'Recommend a project', question: 'Which project best demonstrates Abhishek’s frontend skills, and why?', icon: LayersIcon },
  { label: 'Explore skills', question: 'What is Abhishek’s skill set?', icon: FrontendIcon },
  { label: 'Notice period', question: 'What is Abhishek’s notice period?', icon: ClockIcon },
]

type Exchange = { question: string; answer?: PortfolioAnswer; ai?: boolean }

export function PortfolioChat() {
  const launcher = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const transcript = useRef<HTMLDivElement>(null)
  const [question, setQuestion] = useState('')
  const [exchanges, setExchanges] = useState<Exchange[]>([])
  const [pending, setPending] = useState(false)
  const requestPending = useRef(false)
  const lastProject = useRef<string | undefined>(undefined)

  useLayoutEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight
  }, [exchanges])

  useEffect(() => {
    const panel = dialog.current
    const viewport = window.visualViewport
    if (!panel || !viewport) return

    function fitVisibleViewport() {
      if (!panel?.open || !viewport || viewport.scale !== 1) return
      const keyboardOffset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
      panel.style.setProperty('--chat-visible-height', `${viewport.height}px`)
      panel.style.setProperty('--chat-keyboard-offset', `${keyboardOffset}px`)
    }

    viewport.addEventListener('resize', fitVisibleViewport)
    viewport.addEventListener('scroll', fitVisibleViewport)
    return () => {
      viewport.removeEventListener('resize', fitVisibleViewport)
      viewport.removeEventListener('scroll', fitVisibleViewport)
    }
  }, [])

  async function ask(text: string) {
    const trimmed = text.trim()
    if (!trimmed || requestPending.current) return
    const previousProject = lastProject.current
    let answer = answerQuestion(trimmed, previousProject)
    let ai = false

    if (answer.tryAi) {
      requestPending.current = true
      setPending(true)
      setExchanges((previous) => [...previous, { question: trimmed }])
      try {
        const response = await fetch('/api/portfolio-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: trimmed, projectSlug: previousProject }),
          signal: AbortSignal.timeout(17_000),
        })
        if (response.ok && response.status !== 204) {
          const generated = await response.json() as PortfolioAnswer
          if (typeof generated.text === 'string' && generated.text.trim()) {
            answer = generated
            ai = true
          }
        }
      } catch {
        // A static preview, a quota limit or a connection issue still has a local answer.
      } finally {
        requestPending.current = false
        setPending(false)
      }
      setExchanges((previous) => [...previous.slice(0, -1), { question: trimmed, answer, ai }])
    } else {
      setExchanges((previous) => [...previous, { question: trimmed, answer }])
    }

    if (answer.projectSlug) lastProject.current = answer.projectSlug
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (requestPending.current) return
    void ask(question)
    setQuestion('')
  }

  function closeChat() {
    dialog.current?.close()
    launcher.current?.focus({ preventScroll: true })
  }

  return (
    <div className="portfolio-chat">
      <button
        ref={launcher}
        type="button"
        className="chat-launcher"
        aria-haspopup="dialog"
        aria-controls="portfolio-chat-dialog"
        onClick={() => {
          dialog.current?.showModal()
          closeButton.current?.focus()
        }}
      >
        <span className="chat-launcher-icon"><ChatIcon /></span>
        Ask Abhishek
      </button>

      <dialog
        ref={dialog}
        id="portfolio-chat-dialog"
        className="chat-dialog"
        aria-labelledby="portfolio-chat-title"
        onClose={(event) => {
          event.currentTarget.style.removeProperty('--chat-visible-height')
          event.currentTarget.style.removeProperty('--chat-keyboard-offset')
        }}
        onCancel={(event) => {
          event.preventDefault()
          closeChat()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeChat()
        }}
      >
        <div className="chat-panel">
          <header className="chat-header">
            <span className="chat-header-icon"><ChatIcon /></span>
            <div>
              <h2 id="portfolio-chat-title">Ask Abhishek</h2>
              <p>Portfolio assistant</p>
            </div>
            <button ref={closeButton} type="button" className="chat-close" aria-label="Close portfolio chat" onClick={closeChat}>
              <CloseIcon />
            </button>
          </header>

          <div className="chat-scroll" ref={transcript}>
            {exchanges.length === 0 && (
              <div className="chat-welcome">
                <h3>What would you like to know?</h3>
                <p>Ask about Abhishek’s work, experience or availability. Open-ended questions may use AI with public portfolio and CV information.</p>
                <div className="chat-suggestions">
                  {suggestions.map(({ label, question: prompt, icon: Icon }) => (
                    <button key={label} type="button" onClick={() => {
                      transcript.current?.querySelector<HTMLElement>('[role="log"]')?.focus({ preventScroll: true })
                      void ask(prompt)
                    }}>
                      <Icon />{label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="chat-log" role="log" aria-label="Conversation" tabIndex={-1}>
              {exchanges.map(({ question: prompt, answer, ai }, index) => (
                <div className="chat-exchange" key={index}>
                  <p className="chat-question"><span className="sr-only">You: </span>{prompt}</p>
                  <div className="chat-answer">
                    {ai && <span className="chat-answer-label">AI-assisted answer</span>}
                    <p><span className="sr-only">Portfolio assistant: </span>{answer?.text ?? 'Looking through the portfolio…'}</p>
                    {answer?.link && (answer.link.download
                      ? <a className="chat-answer-link" href={answer.link.to} download>{answer.link.label}<ArrowIcon /></a>
                      : <Link className="chat-answer-link" to={answer.link.to} onClick={() => dialog.current?.close()}>{answer.link.label}<ArrowIcon /></Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="chat-composer" onSubmit={submit}>
            <label htmlFor="portfolio-chat-question" className="sr-only">Your question</label>
            <input id="portfolio-chat-question" value={question} onChange={(event) => setQuestion(event.target.value)}
              placeholder="Type a question…" maxLength={240} autoComplete="off" />
            <button type="submit" aria-label="Send question" disabled={pending || !question.trim()}><ArrowIcon /></button>
          </form>
        </div>
      </dialog>
    </div>
  )
}
