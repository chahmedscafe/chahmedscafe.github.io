import { useMemo, useState } from 'react'
import { COOKIE_RECIPES, CHAI_RECIPES, BAKE_RECIPES, ALL_RECIPES, SPICES, SECTION_OF } from '../../data/recipes'
import { RecipeArt, Stamp } from '../Art'
import { Botanicals } from '../Book'

const spiceName = (id) => SPICES.find((s) => s.id === id)?.name || id
const link = (r) => `#/cafe/${SECTION_OF[r.kind]}/${r.id}`

function Card({ r, i }) {
  return (
    <a href={link(r)} className="recipe-card" style={{ '--r': `${((i * 37) % 7) - 3}deg` }}>
      <span className="card-art"><RecipeArt recipe={r} size={104} /></span>
      <span className="card-name">{r.name}</span>
      <span className="card-meta">{r.makes} · {r.time.split(' +')[0]}</span>
    </a>
  )
}

function Spread({ left, right }) {
  return (
    <div className="spread-pages">
      <div className="pg pg-l">{left}</div>
      <div className="pg pg-r">{right}</div>
    </div>
  )
}

export function Cookies() {
  return (
    <Spread
      left={<>
        <p className="kicker">Chapter i</p>
        <h2>The cookie jar</h2>
        <p className="lede">Eight cookies we bake again and again. Pick one and the recipe card opens.</p>
        <p className="margin-note">Tip: chill the dough. Always chill the dough.</p>
        <Botanicals />
      </>}
      right={<div className="card-grid">{COOKIE_RECIPES.map((r, i) => <Card key={r.id} r={r} i={i} />)}</div>}
    />
  )
}

export function Chai() {
  return (
    <Spread
      left={<>
        <p className="kicker">Chapter ii</p>
        <h2>Chai & warm drinks</h2>
        <p className="lede">The teapot is always on. Handwritten recipes for the cups we pour at the counter.</p>
        <p className="margin-note">Boil it twice for proper karak.</p>
        <Botanicals />
      </>}
      right={<div className="card-grid">{CHAI_RECIPES.map((r, i) => <Card key={r.id} r={r} i={i} />)}</div>}
    />
  )
}

export function Bakes() {
  const groups = ['Banana bread', 'Cupcakes']
  return (
    <Spread
      left={<>
        <p className="kicker">Chapter iii</p>
        <h2>The baking shelf</h2>
        <p className="lede">Loaves for slicing and cupcakes for sharing.</p>
        <p className="margin-note">Spotty bananas make the best bread.</p>
        <Botanicals />
      </>}
      right={groups.map((g) => (
        <div key={g}>
          <h3 className="group-title">{g}</h3>
          <div className="card-grid">{BAKE_RECIPES.filter((r) => r.group === g).map((r, i) => <Card key={r.id} r={r} i={i} />)}</div>
        </div>
      ))}
    />
  )
}

export function RecipeView({ recipe: r }) {
  const list = ALL_RECIPES.filter((x) => x.kind === r.kind)
  const i = list.findIndex((x) => x.id === r.id)
  const prev = list[(i - 1 + list.length) % list.length]
  const next = list[(i + 1) % list.length]
  const [ticked, setTicked] = useState({})
  return (
    <div className="recipe-view">
      <Spread
        left={<>
          <a className="crumb" href={`#/cafe/${SECTION_OF[r.kind]}`}>← all {r.kind === 'cookie' ? 'cookies' : r.kind === 'chai' ? 'chai' : 'bakes'}</a>
          <div className="recipe-art"><RecipeArt recipe={r} size={190} /></div>
          <h2>{r.name}</h2>
          {r.description && <p className="lede">{r.description}</p>}
          <dl className="facts">
            <div><dt>Makes</dt><dd>{r.makes}</dd></div>
            <div><dt>Time</dt><dd>{r.time}</dd></div>
            {r.oven && <div><dt>Oven</dt><dd>{r.oven}</dd></div>}
          </dl>
          <div className="stamps">{r.spices.map((s) => <a key={s} href={`#/cafe/spice/${s}`}><Stamp color={SPICES.find((x) => x.id === s)?.color}>{spiceName(s)}</Stamp></a>)}</div>
          <p className="margin-note">{r.note}</p>
        </>}
        right={<>
          <h3 className="group-title">You will need</h3>
          <ul className="ingredients">
            {r.ingredients.map((ing, k) => (
              <li key={k}>
                <label className={ticked[k] ? 'done' : ''}>
                  <input type="checkbox" checked={!!ticked[k]} onChange={() => setTicked((t) => ({ ...t, [k]: !t[k] }))} />
                  <span className="tickbox" aria-hidden="true" />
                  {ing}
                </label>
              </li>
            ))}
          </ul>
          <h3 className="group-title">Method</h3>
          <ol className="method">{r.method.map((m, k) => <li key={k}>{m}</li>)}</ol>
        </>}
      />
      <div className="page-turns">
        <a href={link(prev)} className="turn prev" aria-label={`Previous recipe: ${prev.name}`}>← {prev.name}</a>
        <a href={link(next)} className="turn next" aria-label={`Next recipe: ${next.name}`}>{next.name} →</a>
      </div>
    </div>
  )
}

const FILTERS = [['all', 'Everything'], ['cookie', 'Cookies'], ['chai', 'Chai'], ['Banana bread', 'Banana bread'], ['Cupcakes', 'Cupcakes']]
const NUMERALS = ['i', 'ii', 'iii']

export function Library({ spice }) {
  const [q, setQ] = useState('')
  const [kind, setKind] = useState('all')
  const items = useMemo(() => {
    const s = q.trim().toLowerCase()
    return ALL_RECIPES.filter((r) =>
      (kind === 'all' || r.kind === kind || r.group === kind) &&
      (!spice || r.spices.includes(spice)) &&
      (!s || r.name.toLowerCase().includes(s) || r.ingredients.some((x) => x.toLowerCase().includes(s))))
  }, [q, kind, spice])
  const sp = SPICES.find((x) => x.id === spice)
  return (
    <Spread
      left={<>
        <p className="kicker">{sp ? 'From the spice shelf' : 'Chapter iv'}</p>
        <h2>{sp ? `Recipes with ${sp.name.toLowerCase()}` : 'The whole recipe book'}</h2>
        <p className="lede">{sp ? 'Every recipe that uses this jar. Pick another jar below.' : 'Every recipe in one place. Search by name or by what you have in the cupboard.'}</p>
        <label className="search">
          <span className="sr-only">Search recipes</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: dates, pistachio, karak…" />
        </label>
        <div className="chips" role="group" aria-label="Filter by type">
          {FILTERS.map(([k, label]) => <button key={k} className={`chip ${kind === k ? 'on' : ''}`} onClick={() => setKind(k)} aria-pressed={kind === k}>{label}</button>)}
        </div>
        <p className="small-label">The spice shelf</p>
        <div className="chips" role="group" aria-label="Filter by spice">
          <a href="#/cafe/library" className={`chip ${!spice ? 'on' : ''}`}>Any</a>
          {SPICES.map((s) => <a key={s.id} href={`#/cafe/spice/${s.id}`} className={`chip spice ${spice === s.id ? 'on' : ''}`} style={{ '--c': s.color }}>{s.name}</a>)}
        </div>
      </>}
      right={<>
        <p className="contents-title">Contents</p>
        {items.length === 0 && <p className="lede">Nothing yet. Try another word or spice.</p>}
        <ul className="toc">
          {items.map((r) => (
            <li key={r.id}>
              <a href={link(r)}><span>{r.name}</span><i /><em>{r.kind === 'cookie' ? NUMERALS[0] : r.kind === 'chai' ? NUMERALS[1] : NUMERALS[2]}</em></a>
            </li>
          ))}
        </ul>
      </>}
    />
  )
}
