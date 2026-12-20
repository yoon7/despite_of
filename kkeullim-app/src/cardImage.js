// 확언 카드를 4:5 (1080×1350) 이미지로 그려요. Canvas만 사용해요.
const FF = '"Pretendard Variable", Pretendard, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif'

function roundRect(g, x, y, w, h, r) {
  g.beginPath()
  g.moveTo(x + r, y)
  g.arcTo(x + w, y, x + w, y + h, r)
  g.arcTo(x + w, y + h, x, y + h, r)
  g.arcTo(x, y + h, x, y, r)
  g.arcTo(x, y, x + w, y, r)
  g.closePath()
}

function spacing(g, px) {
  if ('letterSpacing' in g) g.letterSpacing = `${px}px`
}

export async function makeCardBlob({ text, no, dateText }) {
  const W = 1080
  const H = 1350
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')

  try {
    await Promise.all([
      document.fonts.load(`700 70px ${FF}`),
      document.fonts.load(`500 30px ${FF}`),
    ])
  } catch {
    /* 폰트가 없어도 기본 글꼴로 그려요 */
  }

  g.fillStyle = '#FFFFFF'
  g.fillRect(0, 0, W, H)

  // 바깥 흰 카드
  g.save()
  g.shadowColor = 'rgba(30,35,32,0.08)'
  g.shadowBlur = 36
  g.shadowOffsetY = 8
  roundRect(g, 60, 60, 960, 1230, 64)
  g.fillStyle = '#FFFFFF'
  g.fill()
  g.restore()
  roundRect(g, 60, 60, 960, 1230, 64)
  g.strokeStyle = '#E8E2D8'
  g.lineWidth = 3
  g.stroke()

  // 안쪽 크림 카드
  roundRect(g, 88, 88, 904, 1174, 48)
  g.fillStyle = '#FAF8F4'
  g.fill()
  g.strokeStyle = '#E8E2D8'
  g.lineWidth = 2
  g.stroke()

  // 해 아이콘
  g.beginPath()
  g.arc(540, 250, 70, 0, Math.PI * 2)
  g.fillStyle = '#FDF3E1'
  g.fill()
  g.strokeStyle = '#C88A1E'
  g.lineWidth = 6
  g.lineCap = 'round'
  g.beginPath()
  g.arc(540, 250, 22, 0, Math.PI * 2)
  g.stroke()
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    g.beginPath()
    g.moveTo(540 + Math.cos(a) * 36, 250 + Math.sin(a) * 36)
    g.lineTo(540 + Math.cos(a) * 48, 250 + Math.sin(a) * 48)
    g.stroke()
  }

  g.textAlign = 'center'
  g.textBaseline = 'alphabetic'

  g.fillStyle = '#6B6E68'
  g.font = `500 30px ${FF}`
  spacing(g, 2)
  g.fillText(`오늘의 확언 · No.${no}`, 540, 382)

  // 본문: 가장 긴 줄이 카드 안에 들어오도록 글자 크기를 맞춰요
  const lines = text.split('\n')
  let size = 80
  spacing(g, -2)
  g.font = `700 ${size}px ${FF}`
  while (size > 52 && Math.max(...lines.map((l) => g.measureText(l).width)) > 740) {
    size -= 2
    g.font = `700 ${size}px ${FF}`
  }
  const lh = size * 1.5
  const startY = 700 - ((lines.length - 1) * lh) / 2 + size * 0.35
  g.fillStyle = '#1E2320'
  lines.forEach((l, i) => g.fillText(l, 540, startY + i * lh))

  // 구분선, 날짜, 브랜드
  g.fillStyle = 'rgba(200,138,30,0.5)'
  g.fillRect(492, 1040, 96, 4)
  g.fillStyle = '#6B6E68'
  g.font = `500 30px ${FF}`
  spacing(g, 0)
  g.fillText(dateText, 540, 1110)
  g.fillStyle = '#8F5D0E'
  g.font = `700 32px ${FF}`
  spacing(g, 1)
  g.fillText('이미 이뤘다 치고', 540, 1176)

  return new Promise((resolve) => c.toBlob(resolve, 'image/png'))
}
