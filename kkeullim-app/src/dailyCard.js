// 매일 다른 확언 카드를 고르는 규칙
// - 같은 날에는 항상 같은 카드가 나와요 (하루 한 장).
// - 문장을 한 번 섞어 둔 순서를 날짜대로 한 칸씩 넘겨요. 그래서 100일 동안은 같은 카드가 겹치지 않아요.
// - '광고 보고 한 장 더'는 오늘 카드와 50칸 떨어진 카드를 차례로 보여줘요. (내일 카드를 미리 보여주지 않아요)

const EPOCH = Date.UTC(2026, 0, 1)
export const DEFAULT_SEED = 20261220 // 사용자마다 다른 값을 저장해 두고 써요 (store.js)

// 같은 값이면 항상 같은 난수가 나오는 간단한 생성기
function mulberry32(a) {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const orderCache = new Map()
function orderOf(n, seed) {
  const key = `${n}:${seed}`
  if (!orderCache.has(key)) {
    const rand = mulberry32(seed)
    const order = Array.from({ length: n }, (_, i) => i)
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }
    orderCache.set(key, order)
  }
  return orderCache.get(key)
}

// 날짜를 '2026-01-01로부터 며칠째'로 바꿔요. 시간대와 상관없이 달력 날짜만 봐요.
export function dayNumber(date) {
  return Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - EPOCH) / 86400000)
}

// date: 날짜, extra: 0이면 오늘의 카드, 1·2·3…은 '한 장 더' 카드
export function dailyIndex(date, extra = 0, n = 100, seed = DEFAULT_SEED) {
  const order = orderOf(n, seed)
  const step = extra === 0 ? 0 : Math.floor(n / 2) + extra - 1
  return order[(((dayNumber(date) + step) % n) + n) % n]
}
