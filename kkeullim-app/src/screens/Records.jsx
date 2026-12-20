import { useState } from 'react'
import { ChevronLeft, ChevronRight, Check, Download, Sun } from 'lucide-react'
import { AdBanner, Card } from '../components'
import { TODAY, dateLabel } from '../data'
import { useCardSaver } from '../useCardSaver'

// 2026년 12월: 1일이 화요일. 5일~19일 기록, 20일은 오늘.
const LINES = {
  19: '합격 문자를 받고 엄마에게 전화했어요. 정말 감사해요.',
  18: '첫 출근길, 사원증을 목에 걸고 웃고 있었어요.',
}

export default function Records({ written, todayLine, collection }) {
  const [selected, setSelected] = useState(19)
  const [showAll, setShowAll] = useState(false)
  const { save, busy, sheet } = useCardSaver()

  const days = [null, null, ...Array.from({ length: 31 }, (_, i) => i + 1)]
  const isDone = (n) => (n >= 5 && n <= 19) || (n === TODAY && written)
  const total = 15 + (written ? 1 : 0)

  const cardOfDay = collection.find((c) => c.day === selected)
  const line = selected === TODAY ? todayLine : LINES[selected] ?? '이 날의 한 줄이 여기에 보여요.'
  const hasEntry = isDone(selected)

  const sorted = [...collection].reverse() // 최근에 모은 카드부터
  const visible = showAll ? sorted : sorted.slice(0, 4)

  return (
    <div className="flex flex-col gap-4 px-5 pt-10">
      <h1 className="text-[22px] font-bold">나의 기록</h1>

      <div className="grid grid-cols-3 gap-2">
        {[
          ['총 기록', `${total}일`],
          ['최장 연속', `${total}일`],
          ['모은 카드', `${collection.length}장`],
        ].map(([k, v]) => (
          <Card key={k} className="px-3.5 py-3">
            <p className="text-xs text-sub">{k}</p>
            <p className="mt-0.5 text-lg font-bold">{v}</p>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <button aria-label="이전 달" className="flex size-11 items-center justify-center rounded-xl active:bg-soft">
            <ChevronLeft size={20} />
          </button>
          <span className="text-[15px] font-semibold">2026년 12월</span>
          <button aria-label="다음 달" className="flex size-11 items-center justify-center rounded-xl active:bg-soft">
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="mt-1 grid grid-cols-7 text-center text-xs text-sub">
          {['일', '월', '화', '수', '목', '금', '토'].map((d) => (
            <span key={d} className="py-1">
              {d}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {days.map((n, i) =>
            n === null ? (
              <span key={`b${i}`} />
            ) : (
              <button
                key={n}
                onClick={() => setSelected(n)}
                aria-label={`12월 ${n}일${isDone(n) ? ', 기록함' : ''}`}
                aria-pressed={selected === n}
                className="flex h-11 items-center justify-center"
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full text-sm ${
                    selected === n
                      ? 'bg-amber-ink font-semibold text-white'
                      : isDone(n)
                        ? 'bg-sage-tint font-semibold text-sage-ink'
                        : n === TODAY
                          ? 'border-2 border-amber font-semibold text-amber-ink'
                          : 'text-sub'
                  }`}
                >
                  {n}
                </span>
              </button>
            ),
          )}
        </div>
      </Card>

      <Card className="p-5">
        <p className="text-[13px] text-sub">12월 {selected}일의 한 줄</p>
        {hasEntry ? (
          <>
            <p className="mt-2 text-[17px] leading-[1.6] font-semibold">{line}</p>
            {cardOfDay && (
              <p className="mt-2 flex items-center gap-1.5 text-[13px] text-amber-ink">
                <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                받은 카드 · {cardOfDay.text.replace('\n', ' ')}
              </p>
            )}
          </>
        ) : (
          <p className="mt-2 text-[15px] text-sub">
            {selected > TODAY ? '아직 오지 않은 날이에요.' : '이 날은 쉬어 간 날이에요.'}
          </p>
        )}
      </Card>

      {/* 모은 카드 */}
      <section aria-labelledby="collection-title">
        <div className="flex items-end justify-between">
          <h2 id="collection-title" className="text-[17px] font-bold">
            모은 카드 <span className="text-amber-ink">{collection.length}장</span>
          </h2>
          {collection.length > 4 && (
            <button onClick={() => setShowAll((v) => !v)} className="h-11 text-[13px] font-medium text-sub">
              {showAll ? '접기' : '전체 보기'}
            </button>
          )}
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {visible.map((c) => (
            <li key={c.id}>
              <MiniCard
                card={c}
                busy={busy}
                onSave={() => save({ text: c.text, no: c.no, dateText: dateLabel(c.day) })}
              />
            </li>
          ))}
        </ul>
      </section>

      <button className="h-12 rounded-xl border border-amber bg-amber-tint text-[15px] font-semibold text-amber-ink transition active:brightness-95">
        소원이 이뤄졌어요!
      </button>

      <AdBanner />
      {sheet}
    </div>
  )
}

function MiniCard({ card, onSave, busy }) {
  return (
    <div className="relative rounded-2xl border border-line bg-white p-1.5 shadow-card">
      <div className="flex flex-col items-center rounded-xl border border-line bg-cream px-3 py-3 text-center" style={{ aspectRatio: '4 / 5' }}>
        <Sun size={18} strokeWidth={1.6} className="text-amber" aria-hidden="true" />
        <p className="my-auto text-[15px] leading-[1.5] font-bold tracking-[-0.02em] whitespace-pre-line">{card.text}</p>
        <p className="text-xs text-sub">{dateLabel(card.day)}</p>
      </div>
      <button
        onClick={onSave}
        disabled={busy}
        aria-label={`${card.text.replace('\n', ' ')} 카드 이미지로 저장`}
        className="group absolute top-1 right-1 flex size-11 items-center justify-center"
      >
        <span className="flex size-8 items-center justify-center rounded-full border border-line bg-white/95 text-sub shadow-card group-active:bg-soft">
          <Download size={16} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </button>
    </div>
  )
}
