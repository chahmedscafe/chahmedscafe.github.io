import { useCallback, useEffect, useRef, useState } from 'react'
import { Materials } from './components/Ornaments'
import { Cover, OpenBook } from './components/Book'
import CafeRoom from './components/CafeRoom'
import Panel, { TABS } from './components/Panel'
import { load, save } from './store'

// Routes live in the URL hash so the back button and shared links work:
//   #/            the closed book       #/book        the open book + doorway
//   #/cafe        inside the café       #/cafe/<section>[/<id>]  a page of the recipe book
function parse() {
  const [scene = '', section, id] = location.hash.replace(/^#\/?/, '').split('/')
  return { scene: scene || 'cover', section, id }
}
const go = (path) => { location.hash = path }

const ROOM_TO_SECTION = (id) => (id.startsWith('spice:') ? `spice/${id.slice(6)}` : id)

export default function App() {
  const [route, setRoute] = useState(parse)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [entry, setEntry] = useState(null) // where the doorway was, for the step-inside zoom
  const returning = load('chc-visited', false)
  const roomScroll = useRef()

  useEffect(() => {
    const onHash = () => setRoute(parse())
    window.addEventListener('hashchange', onHash)
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const onMq = () => setReduced(mq.matches)
    mq.addEventListener('change', onMq)
    return () => { window.removeEventListener('hashchange', onHash); mq.removeEventListener('change', onMq) }
  }, [])

  useEffect(() => { if (route.scene === 'cafe') save('chc-visited', true) }, [route.scene])
  useEffect(() => {
    const titles = { cover: "ChAhmed's Café", book: "ChAhmed's Café · Welcome inside", cafe: "ChAhmed's Café · Inside the café" }
    const tab = TABS.find(([k]) => k === route.section)
    document.title = tab ? `${tab[1]} · ChAhmed's Café` : titles[route.scene] || titles.cover
  }, [route])

  const enterCafe = useCallback((rect) => {
    if (rect) setEntry({ x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.55, w: rect.width, h: rect.height })
    go('/cafe')
  }, [])
  const closePanel = useCallback(() => go('/cafe'), [])
  // on narrow screens the room scrolls sideways: start looking at the middle
  useEffect(() => {
    const el = roomScroll.current
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (el.scrollWidth - el.clientWidth) * 0.42
  }, [route.scene])

  const { scene, section, id } = route
  return (
    <div className={`app scene-${scene} ${reduced ? 'reduced' : ''}`}>
      <Materials />
      <div className="paper-grain" aria-hidden="true" />
      {scene === 'cover' && <Cover returning={returning} onEnter={() => go('/book')} onSkip={() => go('/cafe')} />}
      {scene === 'book' && <OpenBook reduced={reduced} onDoor={enterCafe} onSkip={() => go('/cafe')} onJump={(s) => go(`/cafe/${s}`)} />}
      {scene === 'cafe' && (
        <main className={`cafe-scene ${entry ? 'stepping-in' : ''}`}
          style={entry ? { '--ox': `${entry.x}px`, '--oy': `${entry.y}px` } : undefined}
          onAnimationEnd={() => setEntry(null)}>
          <h1 className="sr-only">Inside ChAhmed's Café</h1>
          <div className="room-scroll" ref={roomScroll}>
            <div className="room-frame"><CafeRoom onOpen={(id) => go(`/cafe/${ROOM_TO_SECTION(id)}`)} reduced={reduced} /></div>
          </div>
          <p className="room-hint"><span className="wide">Tap anything with a label, or the jars on the spice shelf</span><span className="narrow">Swipe to look around, tap to explore</span></p>
          <nav className="tab-shelf" aria-label="Places in the café">
            <a href="#/" className="tab-home" aria-label="Back to the closed book">Book</a>
            {TABS.map(([k, label]) => <a key={k} href={`#/cafe/${k}`} className={section === k ? 'on' : ''}>{label}</a>)}
          </nav>
          {section && <Panel section={section} id={id} go={go} close={closePanel} />}
        </main>
      )}
    </div>
  )
}
