import { useEffect, useState } from 'react'
import { Quote, PenLine, Sparkles, Check, ChevronRight } from 'lucide-react'
import { Card } from '../components'
import Sprout, { STAGES, stageOf } from '../Sprout'
import { CHALLENGE_DAYS } from '../data'
import { weekOf, hasLine, longDateLabel, dayDiff } from '../store'

export default function Home({ today, wish, startDate, entries, streak, grow, onGrown, written, drawn, cardCount, onWrite, onCard, onEditWish }) {
  const week = weekOf(today)
  const daysSinceStart = dayDiff(today, startDate) + 1
  // 한 줄을 쓰고 돌아오면 어제 값에서 오늘 값으로 천천히 차올라요.
  const [shown, setShown] = useState(grow ? streak - 1 : streak)
  const [sway, setSway] = useState(false)

  useEffect(() => {
    if (!grow) {
      setShown(streak)
      return
    }
    const t1 = setTimeout(() => {
      setShown(streak)
      setSway(true)
    }, 450)
    const t2 = setTimeout(() => {
      setSway(false)
      onGrown()
    }, 2300)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [grow, streak])

  const stage = stageOf(shown)
  const progress = Math.min(100, Math.round((shown / CHALLENGE_DAYS) * 100))
  const left = Math.max(0, CHALLENGE_DAYS - shown)

  return (
    <div className="flex flex-col gap-3 px-5 pt-8">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-[13px] text-sub">{longDateLabel(today)}</p>
          <h1 className="mt-0.5 text-[21px] leading-[1.4] font-bold">오늘도 끌어당길 준비 됐나요?</h1>
        </div>
      </header>

      {/* 주간 캘린더 스트립 */}
      <Card className="px-3 py-2.5">
        <ol className="grid grid-cols-7" aria-label="이번 주 기록">
          {week.map((d) => {
            const done = hasLine(entries[d.key])
            return (
              <li key={d.key} className="flex flex-col items-center gap-1">
                <span className={`text-xs ${d.today ? 'font-semibold text-amber-ink' : 'text-sub'}`}>{d.label}</span>
                <span
                  aria-label={`${d.date}일 ${done ? '기록함' : '오늘 기록해 볼까요'}`}
                  className={`flex size-8 items-center justify-center rounded-full text-sm font-semibold ${
                    done ? 'bg-sage-tint text-sage' : 'border-2 border-amber bg-amber-tint text-amber-ink'
                  } ${d.today && done ? 'ring-2 ring-amber ring-offset-2' : ''}`}
                >
                  {done ? <Check size={16} strokeWidth={2.6} aria-hidden="true" /> : d.date}
                </span>
              </li>
            )
          })}
        </ol>
      </Card>

      {/* 나의 소원: 인용구 카드 */}
      <Card className="px-5 py-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center text-[13px] font-medium text-sub">
            나의 소원
            <button onClick={onEditWish} className="-my-3 ml-1 flex h-11 items-center px-2 text-[13px] font-semibold text-amber-ink">
              바꾸기
            </button>
          </span>
          <span className="rounded-full bg-amber-tint px-2.5 py-1 text-xs font-semibold text-amber-ink">
            시작한 지 {daysSinceStart}일째
          </span>
        </div>
        <div className="mt-2 flex items-start gap-2">
          <Quote size={22} strokeWidth={1.6} className="mt-1 shrink-0 text-amber" aria-hidden="true" />
          <p className="min-w-0 flex-1 text-[19px] leading-[1.5] font-semibold tracking-[-0.02em]">{wish}</p>
        </div>

      </Card>

      {/* 리추얼 트래커 */}
      <Card className="flex items-center gap-4 p-4">
        <Sprout stage={stage} sway={sway} size={88} />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between">
            <p className="text-lg leading-tight font-bold">{shown}일 연속</p>
            <span className="text-[13px] font-semibold text-sage">{progress}%</span>
          </div>
          <p className="mt-0.5 text-[13px] text-sub">
            새싹 {stage}/{STAGES.length}단계 · {STAGES[stage - 1].name}
          </p>
          <div
            role="progressbar"
            aria-label="21일 챌린지 진행률"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2.5 h-2 overflow-hidden rounded-full bg-soft"
          >
            <div
              className="h-full rounded-full bg-sage transition-[width] duration-[900ms] ease-out motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-1.5 text-xs text-sub">
            {left > 0 ? `21일 챌린지까지 ${left}일 남았어요` : '21일 챌린지를 해냈어요!'}
          </p>
        </div>
      </Card>

      {/* 오늘 할 일 */}
      <h2 className="mt-1 text-[15px] font-semibold">오늘 할 일</h2>
      <div className="grid grid-cols-2 gap-3">
        <TaskCard
          Icon={PenLine}
          title={'이뤄진 것처럼\n한 줄 쓰기'}
          sub={written ? '오늘 남겼어요' : '1분이면 충분해요'}
          done={written}
          onClick={onWrite}
        />
        <TaskCard
          deck
          Icon={Sparkles}
          title="오늘의 확언 카드"
          sub={drawn ? `${cardCount}장 모았어요` : '오늘 한 장 뽑아 볼까요?'}
          done={drawn}
          onClick={onCard}
        />
      </div>
    </div>
  )
}

function TaskCard({ Icon, title, sub, done, onClick, deck = false }) {
  return (
    <div className="relative isolate pb-1.5">
      {deck && (
        <>
          {/* 뒷면이 살짝 겹쳐 보이는 카드 덱 */}
          <span
            aria-hidden="true"
            className="absolute inset-x-1 top-2 bottom-0 -z-10 translate-x-1.5 rotate-[4deg] rounded-2xl border border-line bg-amber-tint"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-1 top-1.5 bottom-0 -z-10 -translate-x-1 rotate-[-3deg] rounded-2xl border border-line bg-white shadow-card"
          />
        </>
      )}
      <button
        onClick={onClick}
        className="flex min-h-[124px] w-full flex-col rounded-2xl border border-line bg-card p-4 text-left shadow-card transition active:scale-[0.98] active:bg-soft"
      >
        <span className="flex w-full items-center justify-between">
          <span className={`flex size-10 items-center justify-center rounded-xl ${done ? 'bg-sage-tint' : 'bg-amber-tint'}`}>
            {done ? (
              <Check size={20} strokeWidth={2.4} className="text-sage" aria-hidden="true" />
            ) : (
              <Icon size={20} strokeWidth={1.8} className="text-amber" aria-hidden="true" />
            )}
          </span>
          <ChevronRight size={18} className="text-sub" aria-hidden="true" />
        </span>
        <span className="mt-auto pt-3 text-[16px] leading-[1.4] font-semibold whitespace-pre-line">{title}</span>
        <span className={`mt-0.5 text-[13px] ${done ? 'font-medium text-sage' : 'text-sub'}`}>{sub}</span>
      </button>
    </div>
  )
}
