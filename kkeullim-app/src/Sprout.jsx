// 새싹 1~5단계 플랫 일러스트 (씨앗 → 떡잎 → 줄기와 잎 → 꽃봉오리 → 만개)
const SAGE = '#4A7C59'
const SAGE_L = '#8DB79A'
const SOIL = '#B08D64'
const SOIL_D = '#9A7852'
const AMBER = '#C88A1E'
const AMBER_L = '#E2B04F'
const AMBER_D = '#8F5D0E'
const CREAM = '#F3D48F'

export const STAGES = [
  { name: '씨앗', from: 0 },
  { name: '떡잎', from: 3 },
  { name: '줄기와 잎', from: 7 },
  { name: '꽃봉오리', from: 13 },
  { name: '만개한 꽃', from: 19 },
]

export function stageOf(streak) {
  let s = 1
  STAGES.forEach((st, i) => {
    if (streak >= st.from) s = i + 1
  })
  return s
}

const stem = (top) => (
  <path d={`M48 72V${top}`} stroke={SAGE} strokeWidth="3.5" strokeLinecap="round" />
)

// 줄기 양쪽 큰 잎 (3·4·5단계 공통)
const bigLeaves = (
  <>
    <path d="M48 62C36 64 26 57 25 47C37 46 47 52 48 62Z" fill={SAGE_L} />
    <path d="M48 54C60 56 70 49 71 39C59 38 49 44 48 54Z" fill={SAGE} />
  </>
)

function Plant({ stage }) {
  if (stage === 1) {
    return (
      <>
        <ellipse cx="48" cy="60" rx="7.5" ry="11" transform="rotate(-14 48 60)" fill={AMBER_D} />
        <path d="M45 52C46 55 46 58 45 61" stroke={AMBER_L} strokeWidth="2" strokeLinecap="round" fill="none" />
      </>
    )
  }
  if (stage === 2) {
    return (
      <>
        {stem(54)}
        <path d="M48 56C38 58 30 52 30 44C40 43 48 48 48 56Z" fill={SAGE_L} />
        <path d="M48 56C58 58 66 52 66 44C56 43 48 48 48 56Z" fill={SAGE} />
      </>
    )
  }
  if (stage === 3) {
    return (
      <>
        {stem(32)}
        {bigLeaves}
        <path d="M48 38C42 39 37 35 36 29C43 28 48 32 48 38Z" fill={SAGE} />
        <path d="M48 38C54 39 59 35 60 29C53 28 48 32 48 38Z" fill={SAGE_L} />
      </>
    )
  }
  if (stage === 4) {
    return (
      <>
        {stem(34)}
        {bigLeaves}
        <path d="M48 11C57 18 59 28 48 37C37 28 39 18 48 11Z" fill={AMBER} />
        <path d="M46 17C42 21 42 26 44 30" stroke={CREAM} strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M48 40C38 40 34 32 36 25C42 27 47 33 48 40Z" fill={SAGE} />
        <path d="M48 40C58 40 62 32 60 25C54 27 49 33 48 40Z" fill={SAGE} />
      </>
    )
  }
  return (
    <>
      {stem(40)}
      <g transform="translate(0 9)">{bigLeaves}</g>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <ellipse
          key={i}
          cx="48"
          cy="17"
          rx="6.5"
          ry="11"
          transform={`rotate(${i * 45} 48 28)`}
          fill={i % 2 ? AMBER_L : AMBER}
        />
      ))}
      <circle cx="48" cy="28" r="8" fill={AMBER_D} />
      <circle cx="48" cy="28" r="3.5" fill={CREAM} />
    </>
  )
}

export default function Sprout({ stage, sway = false, size = 88 }) {
  const name = STAGES[stage - 1].name
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} role="img" aria-label={`새싹 ${stage}단계, ${name}`}>
      <rect width="96" height="96" rx="28" fill="#EAF2EC" />
      <g className={sway ? 'sprout-sway' : ''}>
        <g key={stage} className="sprout-in">
          <Plant stage={stage} />
        </g>
      </g>
      <ellipse cx="48" cy="82" rx="30" ry="6" fill={SOIL_D} />
      <path d="M19 82C23 71 35 67 48 67C61 67 73 71 77 82Z" fill={SOIL} />
    </svg>
  )
}
