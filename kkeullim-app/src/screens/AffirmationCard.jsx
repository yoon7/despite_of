import { useState } from 'react'
import { Check, Sun, Download, Share2, PlayCircle } from 'lucide-react'
import { AdBanner, TopBar } from '../components'
import { AFFIRMATIONS } from '../data'

export default function AffirmationCard({ streak, justWrote, drawn, setDrawn, onHome }) {
  const [index, setIndex] = useState(0)
  const [cardKey, setCardKey] = useState(0)

  const drawAnother = () => {
    // 실제 앱에서는 보상형 광고를 다 본 뒤에 실행합니다.
    setIndex((i) => (i + 1) % AFFIRMATIONS.length)
    setCardKey((k) => k + 1)
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar title="오늘의 확언 카드" onBack={onHome} />

      <div className="flex flex-1 flex-col px-5 pb-5">
        {justWrote && (
          <div className="mt-2 flex items-center gap-3 rounded-2xl bg-sage-tint px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-sage">
              <Check size={18} strokeWidth={2.6} className="text-white" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[15px] font-semibold">오늘도 끌어당겼어요</p>
              <p className="text-[13px] text-sage">{streak}일 연속 기록 · 새싹이 한 뼘 자랐어요</p>
            </div>
          </div>
        )}

        {drawn ? (
          <div
            key={cardKey}
            className="animate-card-in mt-4 rounded-3xl border border-line bg-white p-2 shadow-card"
          >
            <div className="flex h-[360px] flex-col items-center rounded-[20px] border border-line bg-cream px-6 py-7 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-amber-tint">
                <Sun size={26} strokeWidth={1.6} className="text-amber" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-medium tracking-[0.08em] text-sub">오늘의 확언 · No.{37 + index}</p>
              <p className="my-auto text-[27px] leading-[1.5] font-bold tracking-[-0.02em] whitespace-pre-line">
                {AFFIRMATIONS[index]}
              </p>
              <div className="h-px w-10 bg-amber/50" aria-hidden="true" />
              <p className="mt-3 text-xs text-sub">2026. 12. 20 · 오늘의 끌림</p>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setDrawn(true)}
            className="mt-4 flex h-[376px] flex-col items-center justify-center gap-4 rounded-3xl border border-line bg-amber-tint shadow-card transition active:scale-[0.99]"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-white shadow-card">
              <Sun size={32} strokeWidth={1.6} className="text-amber" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold">카드를 눌러 오늘의 문장을 받아요</span>
            <span className="text-[13px] text-sub">하루 한 장, 오늘만의 확언이에요</span>
          </button>
        )}

        {drawn && (
          <>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-line bg-white text-[15px] font-medium transition active:bg-soft">
                <Download size={18} strokeWidth={1.8} aria-hidden="true" />
                이미지 저장
              </button>
              <button className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-line bg-white text-[15px] font-medium transition active:bg-soft">
                <Share2 size={18} strokeWidth={1.8} aria-hidden="true" />
                공유하기
              </button>
            </div>
            <button
              onClick={drawAnother}
              className="mt-2 flex h-14 items-center justify-center gap-2 rounded-2xl border border-amber bg-amber-tint text-base font-semibold text-amber-ink transition active:brightness-95"
            >
              <PlayCircle size={20} strokeWidth={1.8} aria-hidden="true" />
              광고 보고 한 장 더 뽑기
            </button>
          </>
        )}

        <button onClick={onHome} className="mt-1 h-11 text-[15px] text-sub">
          홈으로 가기
        </button>

        <div className="mt-auto pt-4">
          <AdBanner />
        </div>
      </div>
    </div>
  )
}
