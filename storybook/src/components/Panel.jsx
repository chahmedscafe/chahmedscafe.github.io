import { useEffect, useRef } from 'react'
import { Cookies, Chai, Bakes, RecipeView, Library } from './sections/Recipes'
import Board from './sections/Board'
import Letter from './sections/Letter'
import Dua from './sections/Dua'
import { ALL_RECIPES } from '../data/recipes'

export const TABS = [
  ['cookies', 'Cookies'], ['chai', 'Chai'], ['bakes', 'Bakes'], ['library', 'Recipe book'],
  ['board', 'Noticeboard'], ['letter', 'Letterbox'], ['dua', "Du'a corner"],
]

// The recipe-book overlay that opens over the café. Bookmark tabs switch
// sections instantly; Esc or "Back to the café" closes it.
export default function Panel({ section, id, go, close }) {
  const ref = useRef()
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])
  useEffect(() => { ref.current?.focus({ preventScroll: true }) }, [section])

  const recipe = id && ['cookies', 'chai', 'bakes'].includes(section) ? ALL_RECIPES.find((r) => r.id === id) : null
  let body
  if (recipe) body = <RecipeView recipe={recipe} go={go} />
  else if (section === 'cookies') body = <Cookies go={go} />
  else if (section === 'chai') body = <Chai go={go} />
  else if (section === 'bakes') body = <Bakes go={go} />
  else if (section === 'library') body = <Library go={go} />
  else if (section === 'spice') body = <Library go={go} spice={id} />
  else if (section === 'board') body = <Board />
  else if (section === 'letter') body = <Letter />
  else if (section === 'dua') body = <Dua />
  else body = <Library go={go} />

  const activeTab = section === 'spice' ? 'library' : section
  return (
    <div className="panel-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className={`panel panel-${section}`} role="dialog" aria-modal="true" aria-label="Recipe book" tabIndex={-1} ref={ref}>
        <nav className="bookmarks" aria-label="Sections">
          {TABS.map(([k, label]) => (
            <a key={k} href={`#/cafe/${k}`} className={`bookmark bm-${k} ${activeTab === k ? 'on' : ''}`} aria-current={activeTab === k ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <button className="close-tab" onClick={close} aria-label="Back to the café">← Back to the café</button>
        <div className="panel-body" key={`${section}/${id || ''}`}>{body}</div>
      </div>
    </div>
  )
}
