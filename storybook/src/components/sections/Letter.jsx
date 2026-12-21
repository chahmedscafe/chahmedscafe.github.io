import { useState } from 'react'

// The letterbox: a folded letter with the newsletter form.
// To start collecting sign-ups, put a form endpoint here (for example a
// Formspree or Buttondown form URL). Until then nothing is sent anywhere.
export const LETTERBOX_ENDPOINT = ''

export default function Letter() {
  const [state, setState] = useState('idle')
  const [name, setName] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (!LETTERBOX_ENDPOINT) { setState('offline'); return }
    setState('sending')
    try {
      const res = await fetch(LETTERBOX_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      setState(res.ok ? 'sent' : 'error')
    } catch { setState('error') }
  }
  return (
    <div className="letter-scene">
      <div className="envelope-back" aria-hidden="true" />
      <form className="letter" onSubmit={submit}>
        <p className="letter-date">From the café, with love</p>
        <h2>Dear friend,</h2>
        <p className="letter-body">
          Once a month we write a little letter: a new recipe from the journal, what came out of the oven, and a du'a to carry with you.
          Leave your name and email below and we'll post it to your inbox.
        </p>
        {state === 'sent' ? (
          <p className="letter-thanks">JazakAllahu khayran{name ? `, ${name}` : ''}. Your first letter is on its way soon.</p>
        ) : (
          <>
            <label className="field"><span>Your name</span><input name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" /></label>
            <label className="field"><span>Your email</span><input name="email" type="email" required autoComplete="email" /></label>
            <fieldset className="likes">
              <legend>I'd love to hear about</legend>
              {['New recipes', 'Fresh bakes', 'Community news'].map((t) => (
                <label key={t}><input type="checkbox" name={t} defaultChecked /> {t}</label>
              ))}
            </fieldset>
            <button className="btn-label primary" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Posting…' : 'Post my letter'}</button>
            {state === 'offline' && <p className="letter-note">Our letterbox isn't connected yet, so nothing was sent. Please pop back soon, insha'Allah.</p>}
            {state === 'error' && <p className="letter-note">The post didn't go through. Please try again in a moment.</p>}
          </>
        )}
        <p className="letter-sign">Ahmed & family</p>
        <span className="wax-seal" aria-hidden="true">C</span>
      </form>
    </div>
  )
}
