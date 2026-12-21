// Hand-drawn portraits of the two of us, based on the logo. Ink outlines plus a
// gentle "line boil" filter (see SketchFilters) make them feel drawn by hand.
// Each character is drawn in a 220×440 box (feet at y=440). Arms have a
// shoulder and an elbow, so poses bend naturally; poses live in global.css.

const SKIN_HER = '#f2c6a4'
const SKIN_HIM = '#d49a74'
const HIJAB = '#7c2f24'
const NAVY = '#24324f'
export const INK = '#3a2418'
const ink = { stroke: INK, strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' }
const thin = { stroke: INK, strokeWidth: 1.6, strokeLinecap: 'round', fill: 'none' }

// Shared SVG filters: put once anywhere in the page.
export function SketchFilters({ still = false }) {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="sketch" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="2">
            {!still && <animate attributeName="seed" values="2;5;8;11" dur="0.72s" calcMode="discrete" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="3.2" />
        </filter>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.2" opacity="0.28" />
        </pattern>
      </defs>
    </svg>
  )
}

function Eyes({ y = 0, happy = false, gap = 26 }) {
  if (happy) {
    return (
      <g className="blink" style={{ transformOrigin: `110px ${92 + y}px` }}>
        {[-1, 1].map((s) => (
          <path key={s} d={`M${110 + s * gap / 2 - 6} ${92 + y} q6 -6 12 0`} stroke={INK} strokeWidth="3.2" fill="none" strokeLinecap="round" />
        ))}
      </g>
    )
  }
  return (
    <g className="blink" style={{ transformOrigin: `110px ${92 + y}px` }}>
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={110 + (s * gap) / 2} cy={92 + y} rx="4.4" ry="5.4" fill={INK} />
          <circle cx={110 + (s * gap) / 2 + 1.5} cy={90 + y} r="1.5" fill="#fff" />
        </g>
      ))}
    </g>
  )
}

// Two-part arm: upper arm rotates at the shoulder, forearm at the elbow.
function Arm({ side, sleeve, skin, pose, children, cuff }) {
  const sx = side < 0 ? 62 : 158
  const s = side < 0 ? 'l' : 'r'
  return (
    <g className={`arm arm-${s} pose-${pose}`} style={{ transformOrigin: `${sx}px 182px` }}>
      <path d={`M${sx - 15} 188 Q${sx - 16} 174 ${sx} 172 Q${sx + 16} 174 ${sx + 15} 188 Q${sx + 17} 216 ${sx + 13} 240 Q${sx} 252 ${sx - 13} 240 Q${sx - 17} 216 ${sx - 15} 188 Z`} fill={sleeve} {...ink} />
      <g className={`fore fore-${s} pose-${pose}`} style={{ transformOrigin: `${sx}px 238px` }}>
        <path d={`M${sx - 13} 242 Q${sx} 230 ${sx + 13} 242 Q${sx + 14} 266 ${sx + 11} 284 Q${sx} 292 ${sx - 11} 284 Q${sx - 14} 266 ${sx - 13} 242 Z`} fill={sleeve} {...ink} />
        {cuff && <rect x={sx - 12} y="278" width="24" height="9" rx="4.5" fill={cuff} {...ink} strokeWidth="1.6" />}
        <ellipse cx={sx} cy="296" rx="12" ry="13" fill={skin} {...ink} />
        <path d={`M${sx - 6} 290 q6 4 12 0`} {...thin} />
        {children}
      </g>
    </g>
  )
}

export function Her({ x = 0, y = 0, scale = 1, pose = 'hold', apron = '#d9c3a0', apronStrap = '#b08a5e', children, leftProp, rightProp }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-110 -440)`}>
      <g className={`character her pose-${pose}`} filter="url(#sketch)">
        <g className="sway" style={{ transformOrigin: '110px 440px' }}>
          {/* hijab: falls from the head onto the shoulders, nothing longer behind */}
          <path d="M110 32 C 72 32, 60 70, 62 118 C 63 150, 58 172, 60 190 L 160 190 C 162 172, 157 150, 158 118 C 160 70, 148 32, 110 32 Z" fill={HIJAB} {...ink} />
          {/* blouse */}
          <path d="M60 186 C 78 166, 142 166, 160 186 C 172 198, 174 232, 174 280 C 176 350, 180 400, 176 426 Q 174 440 160 440 L 60 440 Q 46 440 44 426 C 40 400, 44 350, 46 280 C 46 232, 48 198, 60 186 Z" fill="#f5ecdf" {...ink} />
          <path d="M110 196 L110 440" {...thin} opacity="0.5" />
          {[232, 264].map((by) => <circle key={by} cx="118" cy={by} r="3.2" fill="#e4d6c2" {...ink} strokeWidth="1.4" />)}
          <path d="M60 300 q8 40 4 90 M160 300 q-8 40 -4 90" {...thin} opacity="0.35" />
          {apron && (
            <g>
              <path d="M76 250 Q110 244 144 250 Q152 252 152 262 L 158 424 Q 158 438 144 438 L 76 438 Q 62 438 62 424 L 68 262 Q 68 252 76 250 Z" fill={apron} {...ink} />
              <path d="M76 250 Q110 244 144 250 Q152 252 152 262 L 158 424 Q 158 438 144 438 L 76 438 Q 62 438 62 424 L 68 262 Q 68 252 76 250 Z" fill="url(#hatch)" opacity="0.5" />
              <path d="M76 258 L144 258" stroke={apronStrap} strokeWidth="2.4" strokeDasharray="5 4" />
              <path d="M80 250 L92 196 M140 250 L128 196" stroke={apronStrap} strokeWidth="5" strokeLinecap="round" />
              <rect x="92" y="292" width="36" height="26" rx="4" fill="none" stroke={apronStrap} strokeWidth="2.2" strokeDasharray="4 3" />
            </g>
          )}
          {/* hijab front drape */}
          <path d="M66 120 C 60 170, 72 200, 110 222 C 148 200, 160 170, 154 120 Z" fill={HIJAB} {...ink} />
          <path d="M84 150 q14 30 26 44 M136 150 q-12 28 -24 44" {...thin} opacity="0.45" />
          {/* face */}
          <ellipse cx="110" cy="98" rx="33" ry="39" fill={SKIN_HER} />
          <path d="M78 84 C 82 58, 102 52, 118 58 C 104 62, 96 72, 94 86 C 90 78, 84 78, 78 84 Z" fill="#6b3a26" />
          <path d="M110 34 C 66 34, 62 80, 70 118 C 74 140, 90 152, 110 156 C 130 152, 146 140, 150 118 C 158 80, 154 34, 110 34 Z M110 56 C 136 56, 146 76, 144 104 C 142 128, 130 142, 110 142 C 90 142, 78 128, 76 104 C 74 76, 84 56, 110 56 Z" fill={HIJAB} fillRule="evenodd" {...ink} />
          <path d="M84 48 C 96 40, 124 40, 136 48" {...thin} opacity="0.5" />
          <path d="M90 84 q7 -4 13 -1 M117 83 q6 -3 13 1" {...thin} strokeWidth="2" />
          <Eyes y={6} />
          <path d="M110 100 q-2 8 2 10" {...thin} opacity="0.6" />
          <circle cx="90" cy="112" r="7" fill="#e89a8c" opacity="0.5" />
          <circle cx="130" cy="112" r="7" fill="#e89a8c" opacity="0.5" />
          <path d="M99 118 Q110 129 121 118 Q110 122 99 118 Z" fill="#a8423b" stroke="#7a2e26" strokeWidth="1.6" strokeLinejoin="round" />
          {children}
        </g>
        <Arm side={-1} sleeve="#f5ecdf" skin={SKIN_HER} pose={pose} cuff="#e6d8c4">{leftProp}</Arm>
        <Arm side={1} sleeve="#f5ecdf" skin={SKIN_HER} pose={pose} cuff="#e6d8c4">{rightProp}</Arm>
      </g>
    </g>
  )
}

export function Him({ x = 0, y = 0, scale = 1, pose = 'hold', apron = '#c4864a', apronStrap = '#8a5a30', shirt = NAVY, children, leftProp, rightProp }) {
  const curls = [
    [70, 60, 15], [84, 42, 16], [104, 34, 17], [126, 36, 16], [144, 48, 15], [152, 66, 13], [66, 78, 12],
    [94, 50, 12], [118, 48, 12], [136, 58, 12], [156, 84, 10], [64, 94, 9],
  ]
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-110 -440)`}>
      <g className={`character him pose-${pose}`} filter="url(#sketch)">
        <g className="sway alt" style={{ transformOrigin: '110px 440px' }}>
          <path d="M54 190 C 74 166, 146 166, 166 190 C 180 204, 184 240, 184 290 C 186 360, 188 410, 184 426 Q 182 440 168 440 L 52 440 Q 38 440 36 426 C 32 410, 34 360, 36 290 C 36 240, 40 204, 54 190 Z" fill={shirt} {...ink} />
          <path d="M110 178 L110 440" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
          {[216, 248, 280].map((by) => <circle key={by} cx="110" cy={by} r="3" fill="#e9e4da" />)}
          <rect x="128" y="214" width="26" height="22" rx="7" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.6" />
          <path d="M86 168 Q100 180 110 196 Q106 204 100 206 Q86 196 78 180 Q80 170 86 168 Z M134 168 Q120 180 110 196 Q114 204 120 206 Q134 196 142 180 Q140 170 134 168 Z" fill="#f4f1ea" {...ink} strokeWidth="2" />
          {apron && (
            <g>
              <path d="M72 252 Q110 246 148 252 Q156 254 156 264 L 162 424 Q 162 438 148 438 L 72 438 Q 58 438 58 424 L 64 264 Q 64 254 72 252 Z" fill={apron} {...ink} />
              <path d="M72 252 Q110 246 148 252 Q156 254 156 264 L 162 424 Q 162 438 148 438 L 72 438 Q 58 438 58 424 L 64 264 Q 64 254 72 252 Z" fill="url(#hatch)" opacity="0.45" />
              <path d="M72 260 L148 260" stroke={apronStrap} strokeWidth="2.4" strokeDasharray="5 4" />
              <path d="M76 252 L90 196 M144 252 L130 196" stroke={apronStrap} strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
          <rect x="96" y="134" width="28" height="36" rx="8" fill={SKIN_HIM} {...ink} strokeWidth="2" />
          <ellipse cx="74" cy="100" rx="7" ry="11" fill={SKIN_HIM} {...ink} strokeWidth="2" />
          <ellipse cx="146" cy="100" rx="7" ry="11" fill={SKIN_HIM} {...ink} strokeWidth="2" />
          <ellipse cx="110" cy="96" rx="35" ry="42" fill={SKIN_HIM} {...ink} />
          <path d="M76 96 C 76 128, 88 152, 110 156 C 132 152, 144 128, 144 96 C 140 110, 134 118, 126 120 C 118 112, 102 112, 94 120 C 86 118, 80 110, 76 96 Z" fill="#1f1510" />
          <path d="M96 116 Q110 108 124 116 Q110 114 96 116 Z" fill="#1f1510" />
          <path d="M98 124 Q110 138 122 124 Z" fill="#7a2e26" />
          <path d="M100 124 L120 124 L118 128 L102 128 Z" fill="#fff" />
          {curls.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#1a110c" />)}
          {curls.slice(0, 7).map(([cx, cy, r], i) => <path key={'h' + i} d={`M${cx - r * 0.5} ${cy - r * 0.2} q${r * 0.4} ${-r * 0.5} ${r * 0.8} 0`} stroke="#4a3628" strokeWidth="2" fill="none" />)}
          <path d="M92 74 q8 -5 15 -2 M114 72 q8 -3 15 2" stroke="#1a110c" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <Eyes y={-2} happy gap={30} />
          {[-1, 1].map((s) => <circle key={s} cx={110 + s * 15} cy="90" r="13" fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth="3.4" />)}
          <path d="M107 89 q3 -3 6 0" stroke={INK} strokeWidth="3" fill="none" />
          <path d="M82 88 L76 86 M138 88 L144 86" stroke={INK} strokeWidth="3" />
          <path d="M110 96 q-3 9 2 11" {...thin} opacity="0.6" />
          <circle cx="86" cy="106" r="6" fill="#d9786a" opacity="0.35" />
          <circle cx="134" cy="106" r="6" fill="#d9786a" opacity="0.35" />
          {children}
        </g>
        <Arm side={-1} sleeve={shirt} skin={SKIN_HIM} pose={pose}>{leftProp}</Arm>
        <Arm side={1} sleeve={shirt} skin={SKIN_HIM} pose={pose}>{rightProp}</Arm>
      </g>
    </g>
  )
}
