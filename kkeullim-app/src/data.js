// 고정 문구와 확언 카드 목록. 모든 문구는 해요체 + 긍정형 안내 문구로 통일합니다.
import { AFFIRMATION_TEXTS } from './affirmations'
import { dailyIndex, DEFAULT_SEED } from './dailyCard'

export const AFFIRMATIONS = AFFIRMATION_TEXTS.map((text, i) => ({ no: i + 1, text }))

export const LINE_EXAMPLES = [
  '…해서 정말 감사해요.',
  '드디어 …했어요. 그때 기분이 아직도 생생해요.',
  '오늘 나는 …한 사람으로 하루를 보냈어요.',
]

export const CHALLENGE_DAYS = 21
export const MAX_EXTRA_DRAWS = 5 // 하루에 광고를 보고 더 뽑을 수 있는 최대 장수

// 그 날(date)의 카드. extra가 0이면 기본 카드, 1 이상이면 '한 장 더' 카드
export const cardIndexFor = (date, extra = 0, seed = DEFAULT_SEED) =>
  dailyIndex(date, extra, AFFIRMATIONS.length, seed)
