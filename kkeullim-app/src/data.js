// 시안용 예시 데이터. 실제 앱에서는 저장된 값으로 바뀝니다.
// 모든 문구는 해요체 + 긍정형 안내 문구로 통일합니다.
import { AFFIRMATION_TEXTS } from './affirmations'
import { dailyIndex } from './dailyCard'

export const AFFIRMATIONS = AFFIRMATION_TEXTS.map((text, i) => ({ no: i + 1, text }))

export const LINE_EXAMPLES = [
  '…해서 정말 감사해요.',
  '드디어 …했어요. 그때 기분이 아직도 생생해요.',
  '오늘 나는 …한 사람으로 하루를 보냈어요.',
]

// 알림은 선택이에요. 처음에는 아무것도 골라져 있지 않아요.
export const ALARM_TIMES = ['아침 8시', '점심 12시', '밤 10시']
export const ALARM_NONE = '알림 없이 쓸래요'

// 이번 주 (월~일). 오늘은 12월 20일 일요일이라고 가정해요.
export const WEEK = [
  { label: '월', date: 14 },
  { label: '화', date: 15 },
  { label: '수', date: 16 },
  { label: '목', date: 17 },
  { label: '금', date: 18 },
  { label: '토', date: 19 },
  { label: '일', date: 20, today: true },
]

export const TODAY = 20
export const TODAY_LABEL = '12월 20일 일요일'
export const CHALLENGE_DAYS = 21
export const BASE_STREAK = 12

// 시안에서 '오늘'로 정한 날짜 (실제 앱에서는 new Date())
export const DEMO_TODAY = new Date(2026, 11, TODAY)
export const dayDate = (day) => new Date(2026, 11, day)

// 오늘(또는 그 날)의 카드. extra가 1 이상이면 '한 장 더' 카드
export const cardIndexFor = (day, extra = 0) => dailyIndex(dayDate(day), extra, AFFIRMATIONS.length)

// 지금까지 모은 카드 (5일~19일, 하루 한 장 — 매일 다른 카드)
export function seedCollection() {
  const list = []
  for (let day = 5; day <= 19; day++) {
    const a = AFFIRMATIONS[cardIndexFor(day)]
    list.push({ id: `seed-${day}`, day, no: a.no, text: a.text })
  }
  return list
}

export const dateLabel = (day) => `2026. 12. ${String(day).padStart(2, '0')}`
