import { useState } from 'react'
import { ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { AdBanner, Card } from '../components'

// 2026년 12월: 1일이 화요일. 5일~19일 기록, 20일은 오늘.
const ENTRIES = {
  19: { line: '합격 문자를 받고 엄마에게 전화했다. 정말 감사하다.', card: '나는 매일 조금씩 나아지고 있다' },
  18: { line: '첫 출근길, 사원증을 목에 걸고 웃고 있었다.', card: '좋은 일은 이미 나에게 오는 중이다' },
}

export default function Records({ written, todayLine }) {
  const [selected, setSelected] = useState(19)
  const days = [null, null, ...Array.from({ length: 31 }, (_, i) => i + 1)]
  const isDone = (n) => (n >= 5 && n <= 19) || (n === 20 && written)
  const total = 15 + (written ? 1 : 0)
  const entry =
    selected === 20 && written
      ? { line: todayLine, card: '좋은 일은 이미 나에게 오는 중이다' }
      : ENTRIES[selected] ?? (isDone(selected) ? { line: '이 날의 한 줄이 여기에 보여요.', card: '오늘의 확언 카드' } : null)

  return (
    <div className="flex flex-col gap-4 px-5 pt-10 pb-6">
      <h1 className="text-[22px] font-bold">나의 기록</h1>

      <div className="grid grid-cols-3 gap-2">
        {[
          ['총 기록', `${total}일`],
          ['최장 연속', `${total}일`],
          ['모은 카드', `${total + 2}장`],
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
            <span key={d} className="py-1">{d}</span>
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
                className="flex h-10 items-center justify-center"
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full text-sm ${
                    selected === n
                      ? 'bg-amber font-semibold text-white'
                      : isDone(n)
                        ? 'bg-sage-tint font-semibold text-sage'
                        : n === 20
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
        {entry ? (
          <>
            <p className="mt-2 text-[17px] leading-[1.6] font-semibold">{entry.line}</p>
            <p className="mt-2 flex items-center gap-1.5 text-[13px] text-amber-ink">
              <Check size={14} strokeWidth={2.4} aria-hidden="true" />
              받은 카드 · {entry.card}
            </p>
          </>
        ) : (
          <p className="mt-2 text-[15px] text-sub">이 날은 기록이 없어요.</p>
        )}
      </Card>

      <button className="h-12 rounded-xl border border-amber bg-amber-tint text-[15px] font-semibold text-amber-ink transition active:brightness-95">
        소원이 이뤄졌어요!
      </button>

      <AdBanner />
    </div>
  )
}
