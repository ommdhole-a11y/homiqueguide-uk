import { Reveal } from "./Motion";

// Drawn decoration only, so all of it is hidden from screen readers.

function Coin({ x, y, r = 15, d = 0 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="hm-coin hm-loop" style={{ animationDelay: `${d}s` }}>
        <circle r={r} fill="#fcd34d" stroke="#f59e0b" strokeWidth="2.5" />
        <text y={r * 0.38} textAnchor="middle" fontSize={r * 1.1} fontWeight="800" fill="#92400e">£</text>
      </g>
    </g>
  );
}

function TaxArt() {
  return (
    <svg viewBox="0 0 340 210">
      <ellipse cx="172" cy="196" rx="150" ry="10" fill="#c4b5fd" opacity=".45" />
      <path d="M92 96h120v98H92z" fill="#fff" stroke="#4f46e5" strokeWidth="4" />
      <path d="M180 36h18v34h-18z" fill="#4338ca" />
      <path d="M78 102 152 38l74 64z" fill="#7c3aed" stroke="#4f46e5" strokeWidth="4" strokeLinejoin="round" />
      <path d="M136 194v-44a16 16 0 0 1 32 0v44z" fill="#4f46e5" /><circle cx="161" cy="170" r="2.5" fill="#fcd34d" />
      <path d="M104 114h22v24h-22zM178 114h22v24h-22z" fill="#fde68a" stroke="#4f46e5" strokeWidth="3" /><path d="M115 114v24M104 126h22M189 114v24M178 126h22" stroke="#4f46e5" strokeWidth="2" />
      <g className="hm-tag hm-loop"><path d="M226 84l14 22" stroke="#4338ca" strokeWidth="2.5" /><rect x="222" y="104" width="76" height="40" rx="10" fill="#fff" stroke="#7c3aed" strokeWidth="3" /><text x="260" y="130" textAnchor="middle" fontSize="18" fontWeight="800" fill="#4338ca">Tax</text></g>
      {[0, 1, 2, 3].map((i) => <rect key={i} x="240" y={184 - i * 9} width="46" height="10" rx="5" fill="#fcd34d" stroke="#f59e0b" strokeWidth="2" />)}
      {[0, 1].map((i) => <rect key={i} x="292" y={184 - i * 9} width="38" height="10" rx="5" fill="#fcd34d" stroke="#f59e0b" strokeWidth="2" />)}
      <Coin x={42} y={80} /><Coin x={66} y={150} r={12} d={-2} /><Coin x={272} y={52} r={18} d={-3.5} />
    </svg>
  );
}

function SignArt() {
  const arms = [["Buy", 26, "#4f46e5", 1], ["Rent", 66, "#7c3aed", -1], ["Sell", 106, "#db2777", 1], ["Let", 146, "#b45309", -1]];
  return (
    <svg viewBox="0 0 340 210">
      <ellipse cx="170" cy="200" rx="120" ry="8" fill="#c4b5fd" opacity=".45" />
      <rect x="164" y="10" width="12" height="190" rx="6" fill="#1e1b4b" />
      {arms.map(([t, y, c, dir], i) => (
        <g key={t} className="hm-arm hm-loop" style={{ animationDelay: `${i * -1.3}s`, transformOrigin: `170px ${y + 16}px` }}>
          <path d={dir > 0 ? `M152 ${y}h104l18 16-18 16H152z` : `M188 ${y}H84L66 ${y + 16}l18 16h104z`} fill={c} />
          <text x={dir > 0 ? 210 : 130} y={y + 22} textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">{t}</text>
        </g>
      ))}
    </svg>
  );
}

function SkylineArt() {
  return (
    <svg viewBox="0 0 340 210">
      <circle cx="262" cy="60" r="30" fill="#fcd34d" opacity=".8" />
      <path d="M0 198V150h26v-22h30v40h18v30zM196 198v-58h28v-20h34v36h24v-14h34v56z" fill="#c4b5fd" />
      <g fill="#7c3aed"><path d="M96 198V74h30v124z" /><path d="M92 74h38v-8H92zM97 66l14-40 14 40z" /></g>
      <circle cx="111" cy="92" r="10" fill="#fff" /><path d="M111 92v-7M111 92l5 3" stroke="#1e1b4b" strokeWidth="2" strokeLinecap="round" />
      <g className="hm-wheel hm-loop" fill="none" stroke="#4f46e5"><circle cx="186" cy="130" r="48" strokeWidth="4" />{[0, 30, 60, 90, 120, 150].map((a) => <path key={a} d="M138 130h96" strokeWidth="1.5" transform={`rotate(${a} 186 130)`} />)}{[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => <circle key={a} cx="234" cy="130" r="5" fill="#fff" strokeWidth="2.5" transform={`rotate(${a} 186 130)`} />)}</g>
      <path d="m186 130-22 68M186 130l22 68" stroke="#4338ca" strokeWidth="5" strokeLinecap="round" />
      <path d="M0 198h340" stroke="#4338ca" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function PaperArt() {
  return (
    <svg viewBox="0 0 340 210">
      <ellipse cx="176" cy="200" rx="120" ry="8" fill="#c4b5fd" opacity=".45" />
      <g className="hm-page hm-loop"><rect x="176" y="34" width="112" height="146" rx="10" fill="#ddd6fe" transform="rotate(9 232 107)" /></g>
      <rect x="82" y="26" width="136" height="168" rx="12" fill="#fff" stroke="#4f46e5" strokeWidth="4" />
      <text x="150" y="56" textAnchor="middle" fontSize="19" fontWeight="800" fill="#1e1b4b">Property</text>
      <path d="M98 68h104" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" />
      <rect x="98" y="80" width="50" height="44" rx="6" fill="#ede9fe" /><path d="m106 104 17-14 17 14v14h-34z" fill="#7c3aed" />
      <path d="M158 86h44M158 100h44M158 114h30M98 140h104M98 154h104M98 168h66" stroke="#c4b5fd" strokeWidth="5" strokeLinecap="round" />
      <g className="hm-pen hm-loop"><path d="m232 150 46-58 15 12-46 58-20 8z" fill="#fcd34d" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" /></g>
    </svg>
  );
}

const ART = { tax: TaxArt, sign: SignArt, skyline: SkylineArt, paper: PaperArt };

export function SectionHead({ title, lead, art, children }) {
  const Art = ART[art];
  return (
    <div className="hm-head">
      <Reveal><h2 className="hm-h2">{title}</h2><p className="hm-lead">{lead}</p>{children}</Reveal>
      {Art && <div className="hm-head-art" aria-hidden="true"><Art /></div>}
    </div>
  );
}

/** Rolling fields, a low sun and clouds behind the buying road. */
export function Countryside() {
  return (
    <div className="hm-fields" aria-hidden="true">
      <i className="hm-sun hm-loop" />
      <i className="hm-puff hm-loop" /><i className="hm-puff hm-puff-b hm-loop" />
      <svg viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0 130C200 40 380 60 620 120s520 60 820-40v180H0z" fill="#d9f0dd" />
        <path d="M0 190c260-80 460-50 720-10s480 30 720-50v130H0z" fill="#bfe5c8" />
        <path d="M0 230c300-50 620-30 860-14s380 10 580-24v68H0z" fill="#9fd6ae" />
      </svg>
    </div>
  );
}

/** Street-map lines with pins that pulse. */
export function StreetMap() {
  return (
    <svg className="hm-map" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="#fff" strokeLinecap="round"><path strokeWidth="26" d="M-20 210C260 160 420 320 720 260s460-170 760-90M240-20c40 260-60 420 40 940M1010-20c-60 280 120 520 40 940" /><path strokeWidth="12" d="M-20 560c300-60 520 60 780 0s420-40 700 30M560-20c20 200-40 360 20 940M-20 780c420-50 900 40 1480-40" /></g>
      <path d="M1180 520c70-30 190-10 210 70s-90 130-170 110-120-150-40-180zM60 330c60-20 130 10 130 70s-90 80-130 50-50-100 0-120z" fill="#cfeed6" />
      {[[246, 196], [1396, 140], [574, 566], [1072, 760]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}><circle r="20" className="hm-ping hm-loop" style={{ animationDelay: `${i * -0.8}s` }} /><path d="M0 4c-14-18-18-24-18-32a18 18 0 0 1 36 0c0 8-4 14-18 32z" fill="#7c3aed" /><circle cy="-28" r="7" fill="#fff" /></g>
      ))}
    </svg>
  );
}
