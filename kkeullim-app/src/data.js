// 시안용 예시 데이터. 실제 앱에서는 저장된 값으로 바뀝니다.
// 모든 문구는 해요체 + 긍정형 안내 문구로 통일합니다.

export const AFFIRMATIONS = [
  { no: 37, text: '좋은 일은 이미\n나에게 오고 있어요' },
  { no: 12, text: '나는 매일 조금씩\n나아지고 있어요' },
  { no: 48, text: '내가 바라는 것은\n나를 향해 오고 있어요' },
  { no: 21, text: '오늘의 작은 감사가\n내일의 큰 기쁨이 돼요' },
  { no: 63, text: '나는 원하는 삶을\n누릴 자격이 있어요' },
  { no: 5, text: '지금 이 순간에도\n충분히 잘하고 있어요' },
  { no: 74, text: '마음이 향하는 곳으로\n길이 열리고 있어요' },
  { no: 30, text: '작은 한 걸음이\n큰 변화를 만들어요' },
  { no: 56, text: '나는 기쁜 소식을\n기꺼이 맞이해요' },
  { no: 89, text: '오늘의 나는\n어제보다 한 뼘 자랐어요' },
]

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

// 지금까지 모은 카드 (5일~19일, 하루 한 장)
export function seedCollection() {
  const list = []
  for (let day = 5; day <= 19; day++) {
    const a = AFFIRMATIONS[(day * 3) % AFFIRMATIONS.length]
    list.push({ id: `seed-${day}`, day, no: a.no, text: a.text })
  }
  return list
}

export const dateLabel = (day) => `2026. 12. ${String(day).padStart(2, '0')}`
