import { MiniCookie } from '../../../src/components/world/Props'
import { ink, INK } from './Ornaments'

// Fafa and Mama having coffee at a side table
export default function Guests() {
  const arm = (d, c) => (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth="23" />
      <path d={d} stroke={c} strokeWidth="19" />
    </g>
  )
  return (
    <g className="guests" transform="translate(1109 558) scale(0.85)" role="img" aria-label="Fafa and Mama having coffee">
      <g filter="url(#ink)">
        {[112, 248].map((x) => <path key={x} d={`M${x - 52} 310 V196 Q${x - 52} 168 ${x} 168 Q${x + 52} 168 ${x + 52} 196 V310 h-13 V200 Q${x + 36} 183 ${x} 183 Q${x - 36} 183 ${x - 39} 200 V310 Z`} fill="#8f5a2e" {...ink} />)}
      </g>
      <g filter="url(#ink)">
        <g transform="rotate(3 248 230)">
          <path d="M158,300 C164,250 198,226 248,222 C298,226 332,250 340,300 Z" fill="#8A3B4E" />
          <path d="M248,262 L248,300" stroke="#6C2B3B" strokeWidth="3" />
          <circle cx="256" cy="274" r="3.5" fill="#F4E3CB" />
          <circle cx="256" cy="291" r="3.5" fill="#F4E3CB" />
          <g transform="translate(248 214) scale(0.8) translate(-248 -214)">
          <path d="M248,66 C206,66 188,100 190,140 C191,166 200,184 206,196 C196,214 186,224 174,236 C192,254 218,264 250,263 C282,262 308,250 324,234 C310,222 298,208 290,196 C298,182 305,164 305,140 C308,100 290,66 248,66 Z" fill="#2F3552" />
          <path d="M248,90 C274,90 289,110 289,139 C289,170 272,192 248,192 C224,192 207,170 207,139 C207,110 222,90 248,90 Z" fill="#DFAB84" stroke="#4A5277" strokeWidth="2" />
          <path d="M218,104 C227,94 237,91 248,91 C260,91 271,95 278,105 C268,99 258,97 248,97 C237,97 227,99 218,104 Z" fill="#3A2C2A" />
          <path d="M204,186 C216,216 268,224 292,190 M192,232 C218,254 278,252 306,230 M199,116 C196,138 197,158 201,174" stroke="#4A5277" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M208,88 C218,78 232,73 248,73" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.18" />
          <path d="M222,125 Q231,121 240,124" stroke="#6B4E3D" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M257,124 Q266,121 275,125" stroke="#6B4E3D" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="232" cy="137" rx="3.2" ry="3.5" fill="#3B2418" />
          <ellipse cx="265" cy="137" rx="3.2" ry="3.5" fill="#3B2418" />
          <circle cx="233" cy="135.8" r="1.1" fill="#FFFFFF" />
          <circle cx="266" cy="135.8" r="1.1" fill="#FFFFFF" />
          <path d="M249,145 Q245,153 251,154" stroke="#C48C68" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <ellipse cx="223" cy="155" rx="8" ry="5" fill="#E8836E" opacity="0.32" />
          <ellipse cx="274" cy="155" rx="8" ry="5" fill="#E8836E" opacity="0.32" />
          <path d="M237,166 Q249,176 261,166" stroke="#A8574C" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M226,134 Q232,130 238,134 M259,134 Q265,130 271,134" stroke="#3A241B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M233,160 Q229,167 232,173 M265,160 Q269,167 266,173" stroke="#B98260" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.7" />
          </g>
        </g>
        <g transform="rotate(-3 112 230)">
          <path d="M34,300 C40,254 68,230 112,226 C156,230 184,254 190,300 Z" fill="#8FAE8B" />
          <path d="M70,262 Q112,284 154,262" stroke="#728F6F" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M58,280 l0,20 M68,278 l0,22 M156,278 l0,22 M166,280 l0,20" stroke="#728F6F" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="translate(112 214) scale(0.8) translate(-112 -214)">
          <path d="M112,70 C72,70 58,104 60,140 C61,164 70,182 74,194 C66,212 58,224 50,236 C68,252 92,263 118,260 C142,257 162,244 176,232 C166,220 156,208 150,196 C156,182 163,164 164,140 C166,104 152,70 112,70 Z" fill="#F3E6CF" />
          <path d="M112,93 C135,93 149,110 149,138 C149,167 132,188 112,188 C92,188 75,167 75,138 C75,110 89,93 112,93 Z" fill="#EDBF9D" stroke="#D6C29E" strokeWidth="2" />
          <path d="M87,104 C94,96 102,93 112,93 C123,93 132,96 139,105 C130,100 121,99 112,99 C103,99 95,100 87,104 Z" fill="#3A251D" />
          <path d="M72,170 C82,202 128,212 157,182 M62,224 C86,248 132,248 164,228 M78,198 C96,216 124,218 144,206 M76,82 C66,98 66,122 68,140" stroke="#D6C29E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M92,78 C106,73 126,75 138,84 M157,120 C159,138 157,156 153,170 M84,230 C100,240 118,242 134,237" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.4" />
          <path d="M90,122 Q98,118 107,121" stroke="#5A3B2C" strokeWidth="2.3" fill="none" strokeLinecap="round" />
          <path d="M118,121 Q127,118 135,122" stroke="#5A3B2C" strokeWidth="2.3" fill="none" strokeLinecap="round" />
          <ellipse cx="99" cy="135" rx="3.3" ry="3.8" fill="#3B2115" />
          <ellipse cx="126" cy="135" rx="3.3" ry="3.8" fill="#3B2115" />
          <circle cx="100.1" cy="133.6" r="1.2" fill="#FFFFFF" />
          <circle cx="127.1" cy="133.6" r="1.2" fill="#FFFFFF" />
          <path d="M113,143 Q109,151 115,152" stroke="#C9906C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <ellipse cx="90" cy="152" rx="7" ry="4.5" fill="#F0807A" opacity="0.35" />
          <ellipse cx="134" cy="152" rx="7" ry="4.5" fill="#F0807A" opacity="0.35" />
          <circle cx="132" cy="147" r="1.6" fill="#6B4030" />
          <path d="M100,162 Q112,164 124,162 Q121,172 112,172 Q103,172 100,162 Z" fill="#FFFFFF" stroke="#B5534A" strokeWidth="2" strokeLinejoin="round" />
          <path d="M103,166 Q112,168 121,166" stroke="#AEB3BC" strokeWidth="0.9" fill="none" />
          <path d="M106,165.8 v1.6 M112,166.4 v1.6 M118,165.8 v1.6" stroke="#AEB3BC" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M93,133 Q99,128 105,132 M120,132 Q126,128 132,133" stroke="#2B1A14" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M102,165.6 Q112,168 122,165.6" stroke="#8D929C" strokeWidth="1.1" fill="none" />
          <path d="M104,164.6 v3 M109,165.4 v3 M115,165.4 v3 M120,164.6 v3" stroke="#8D929C" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      </g>
      <g filter="url(#ink)">
        <path d="M62 318 L50 378 M298 318 L310 378" stroke="#7a4a26" strokeWidth="13" strokeLinecap="round" />
        <path d="M0 292 v10 C0 318 80 330 180 330 C280 330 360 318 360 302 v-10 Z" fill="#8f5a2e" {...ink} />
        <ellipse cx="180" cy="292" rx="180" ry="27" fill="url(#woodgrain)" {...ink} />
        {arm('M54 262 Q40 292 82 289', '#8FAE8B')}
        {arm('M172 264 Q178 290 142 290', '#8FAE8B')}
        {arm('M190 264 Q182 292 214 291', '#8A3B4E')}
        {arm('M324 260 Q340 292 280 290', '#8A3B4E')}
        {[[112, '#fbf1dc'], [247, '#b9603a']].map(([x, c]) => (
          <g key={x} transform={`translate(${x} 283)`}>
            <path d="M-15 -14 L-12 8 Q0 15 12 8 L15 -14 Z" fill={c} {...ink} strokeWidth="1.8" />
            <ellipse cy="-14" rx="15" ry="4.5" fill="#8a5a30" {...ink} strokeWidth="1.6" />
            <path d="M-4 -22 q-5 -8 0 -15 M5 -23 q-5 -8 0 -15" fill="none" stroke="#fffaf0" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        {[[91, '#EDBF9D'], [133, '#EDBF9D'], [226, '#DFAB84'], [269, '#DFAB84']].map(([x, c]) => <ellipse key={x} cx={x} cy="289" rx="10" ry="7" fill={c} {...ink} strokeWidth="1.6" />)}
        <ellipse cx="180" cy="308" rx="42" ry="10" fill="#fbf1dc" {...ink} strokeWidth="1.6" />
        <MiniCookie x={164} y={304} r={13} />
        <MiniCookie x={196} y={304} r={13} dough="#5a3322" />
        <MiniCookie x={180} y={299} r={14} />
      </g>
      <text x="180" y="372" textAnchor="middle" className="note-hand" style={{ fontSize: 30 }}>Fafa &amp; Mama</text>
    </g>
  )
}
