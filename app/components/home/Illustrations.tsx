// Illustrationen für den Abschnitt „So fühlt sich das an“ auf der Startseite.
// Farben entsprechen den Design-Tokens in app/globals.css
// (SVG-Attribute wie fill können keine CSS-Variablen auflösen, daher als Hex-Werte).

const INK = '#2B2320';
const INK_SOFT = '#4A3F39';
const PAPER = '#F4EFE8';
const BG = '#EAE2D6';
const BLOB = '#DCD2C4';
const TERRA = '#B4674A';
const TERRA_DARK = '#A45A40';

const svgClass = 'block h-[280px] w-full rounded';

function Backdrop({ ground = true }: { ground?: boolean }) {
  return (
    <>
      <rect width="300" height="280" fill={BG} />
      <ellipse cx="150" cy="150" rx="112" ry="96" fill={BLOB} />
      {ground && (
        <path d="M40 221 H260" stroke={INK} strokeWidth="3" strokeLinecap="round" fill="none" />
      )}
    </>
  );
}

export function TeaIllustration() {
  return (
    <svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: dampfende Tasse Tee" className={svgClass}>
      <Backdrop />
      <path d="M100 130 h100 v48 a40 40 0 0 1 -40 40 h-20 a40 40 0 0 1 -40 -40 z" fill={TERRA} />
      <path d="M200 144 h10 a18 18 0 0 1 0 36 h-10" fill="none" stroke={TERRA} strokeWidth="9" strokeLinecap="round" />
      <path
        d="M125 112 c-10 -14 10 -22 0 -38 M150 112 c-10 -14 10 -22 0 -38 M175 112 c-10 -14 10 -22 0 -38"
        fill="none"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PhoneIllustration() {
  return (
    <svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: Handy im Ruhemodus" className={svgClass}>
      <Backdrop ground={false} />
      <g transform="rotate(-12 150 140)">
        <rect x="108" y="58" width="84" height="164" rx="15" fill={INK} />
        <rect x="115" y="68" width="70" height="144" rx="9" fill={INK_SOFT} />
        <circle cx="148" cy="140" r="23" fill={PAPER} />
        <circle cx="159" cy="131" r="20" fill={INK_SOFT} />
        <circle cx="168" cy="162" r="2.5" fill={PAPER} />
        <circle cx="130" cy="104" r="2" fill={PAPER} />
        <circle cx="170" cy="100" r="1.5" fill={PAPER} />
      </g>
      <circle cx="226" cy="206" r="14" fill={TERRA} />
      <circle cx="246" cy="186" r="7" fill={TERRA} />
    </svg>
  );
}

export function CoilPotIllustration() {
  const coils = [
    { x: 105, y: 205, w: 90, c: TERRA },
    { x: 95, y: 189, w: 110, c: TERRA_DARK },
    { x: 89, y: 173, w: 122, c: TERRA },
    { x: 88, y: 157, w: 124, c: TERRA_DARK },
    { x: 93, y: 141, w: 114, c: TERRA },
    { x: 101, y: 125, w: 98, c: TERRA_DARK },
  ];
  return (
    <svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: Gefäß im Handaufbau aus Tonwülsten" className={svgClass}>
      <Backdrop />
      {coils.map((coil) => (
        <rect key={coil.y} x={coil.x} y={coil.y} width={coil.w} height="16" rx="8" fill={coil.c} />
      ))}
      <path d="M190 133 c22 -2 34 -20 24 -40" fill="none" stroke={TERRA} strokeWidth="14" strokeLinecap="round" />
      <path d="M34 212 q10 -9 20 0 t20 0" fill="none" stroke={TERRA} strokeWidth="10" strokeLinecap="round" />
      <circle cx="240" cy="207" r="13" fill={TERRA_DARK} />
    </svg>
  );
}

export function BowlIllustration() {
  return (
    <svg viewBox="0 0 300 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration: fertige Schale" className={svgClass}>
      <Backdrop />
      <rect x="128" y="211" width="44" height="10" rx="3" fill={INK} />
      <path d="M85 150 h130 a65 65 0 0 1 -130 0 z" fill={INK} />
      <ellipse cx="150" cy="150" rx="65" ry="10" fill={INK_SOFT} />
      <path d="M93 176 q57 22 114 0" fill="none" stroke={TERRA} strokeWidth="8" strokeLinecap="round" />
      <path d="M150 62 l6 18 l18 6 l-18 6 l-6 18 l-6 -18 l-18 -6 l18 -6 z" fill={TERRA} />
      <path d="M212 88 l3 10 l10 3 l-10 3 l-3 10 l-3 -10 l-10 -3 l10 -3 z" fill={TERRA} />
      <path d="M92 96 l2.5 8 l8 2.5 l-8 2.5 l-2.5 8 l-2.5 -8 l-8 -2.5 l8 -2.5 z" fill={TERRA} />
    </svg>
  );
}
