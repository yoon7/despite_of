// 저장하는 데이터와, 거기서 계산해 내는 값들(연속 기록, 모은 카드 등)
import { useCallback, useEffect, useRef, useState } from 'react'
import { storageGet, storageSet, getUserKey } from './toss'
import { AFFIRMATIONS, cardIndexFor } from './data'

const KEY = 'kkeullim.v1'
const WEEKDAY = ['일', '월', '화', '수', '목', '금', '토']

// ───────── 날짜 도구 (기기의 달력 날짜 기준) ─────────
const pad = (n) => String(n).padStart(2, '0')
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const parseYmd = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export const todayKey = () => ymd(new Date())
export const dateLabel = (key) => key.replaceAll('-', '. ')
export const longDateLabel = (key) => {
  const d = parseYmd(key)
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEKDAY[d.getDay()]}요일`
}
export const dayDiff = (a, b) => Math.round((parseYmd(a) - parseYmd(b)) / 86400000)

// ───────── 저장된 데이터 ─────────
const EMPTY = { v: 1, wish: '', startDate: '', seed: 0, userKey: '', entries: {} }

function sanitize(raw) {
  const s = { ...EMPTY }
  if (!raw || typeof raw !== 'object') return s
  if (typeof raw.wish === 'string') s.wish = raw.wish.slice(0, 30)
  if (typeof raw.startDate === 'string') s.startDate = raw.startDate
  if (Number.isInteger(raw.seed)) s.seed = raw.seed
  if (typeof raw.userKey === 'string') s.userKey = raw.userKey
  if (raw.entries && typeof raw.entries === 'object') {
    for (const [k, e] of Object.entries(raw.entries)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !e || typeof e !== 'object') continue
      s.entries[k] = {
        line: typeof e.line === 'string' ? e.line.slice(0, 50) : '',
        drawn: Number.isInteger(e.drawn) && e.drawn > 0 ? e.drawn : 0,
      }
    }
  }
  return s
}

// 사용자 식별키(없으면 무작위 값)로 카드 순서를 정해, 사람마다 다른 순서로 받게 해요. 한 번 정하면 바뀌지 않아요.
function seedFrom(text) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return (h >>> 0) % 2147483647 || 1
}

export function usePersistedState() {
  const [state, setState] = useState(null) // null: 아직 불러오는 중
  const ref = useRef(null)

  useEffect(() => {
    let alive = true
    ;(async () => {
      let saved = EMPTY
      try {
        const text = await storageGet(KEY)
        if (text) saved = sanitize(JSON.parse(text))
      } catch {
        /* 저장된 값이 깨져 있으면 새로 시작해요 */
      }
      if (!saved.userKey) saved.userKey = (await getUserKey()) || ''
      if (!saved.seed) saved.seed = seedFrom(saved.userKey || String(Math.random()))
      if (!alive) return
      ref.current = saved
      setState(saved)
      storageSet(KEY, JSON.stringify(saved))
    })()
    return () => {
      alive = false
    }
  }, [])

  const update = useCallback((fn) => {
    const next = sanitize(fn(ref.current))
    ref.current = next
    setState(next)
    storageSet(KEY, JSON.stringify(next))
  }, [])

  return [state, update]
}

// ───────── 저장값에서 계산하는 값 ─────────
export const hasLine = (e) => !!e?.line?.trim()

// 연속 기록: 오늘 썼으면 오늘부터, 아직이면 어제부터 거꾸로 세요.
export function streakOf(entries, today) {
  let day = hasLine(entries[today]) ? parseYmd(today) : addDays(parseYmd(today), -1)
  let n = 0
  while (hasLine(entries[ymd(day)])) {
    n++
    day = addDays(day, -1)
  }
  return n
}

export function longestStreak(entries) {
  const days = Object.keys(entries).filter((k) => hasLine(entries[k])).sort()
  let best = 0
  let run = 0
  let prev = null
  for (const k of days) {
    run = prev && dayDiff(k, prev) === 1 ? run + 1 : 1
    best = Math.max(best, run)
    prev = k
  }
  return best
}

export const totalDays = (entries) => Object.keys(entries).filter((k) => hasLine(entries[k])).length

// 그 날 받은 카드 목록
export function cardsOf(dayKey, entry, seed) {
  const out = []
  for (let i = 0; i < (entry?.drawn ?? 0); i++) {
    const a = AFFIRMATIONS[cardIndexFor(parseYmd(dayKey), i, seed)]
    out.push({ id: `${dayKey}-${i}`, date: dayKey, no: a.no, text: a.text })
  }
  return out
}

// 모은 카드 전체 (오래된 순)
export function collectionOf(state) {
  return Object.keys(state.entries)
    .sort()
    .flatMap((k) => cardsOf(k, state.entries[k], state.seed))
}

// 이번 주 (월~일)
export function weekOf(today) {
  const t = parseYmd(today)
  const monday = addDays(t, -((t.getDay() + 6) % 7))
  return Array.from({ length: 7 }, (_, i) => {
    const d = addDays(monday, i)
    return { key: ymd(d), label: WEEKDAY[d.getDay()], date: d.getDate(), today: ymd(d) === today }
  })
}
