import { useEffect, useState } from 'react'
import { Check, Sun, Download, Share2, PlayCircle } from 'lucide-react'
import { AdBanner, PageTitle } from '../components'
import { AFFIRMATIONS, MAX_EXTRA_DRAWS, cardIndexFor } from '../data'
import { AD } from '../adConfig'
import { dateLabel, parseYmd } from '../store'
import { preloadRewarded, playRewarded, rewardedSupported, shareText } from '../toss'
import { useCardSaver } from '../useCardSaver'

export default function AffirmationCard({ today, seed, streak, justWrote, drawnCount, onDraw, onDrawMore, onHome }) {
  const { save, busy, sheet } = useCardSaver()
  const drawn = drawnCount > 0
  const extra = Math.max(0, drawnCount - 1) // 오늘 '한 장 더' 뽑은 횟수
  const card = AFFIRMATIONS[cardIndexFor(parseYmd(today), extra, seed)]
  const canMore = drawn && extra < MAX_EXTRA_DRAWS

  // 광고는 화면에 들어올 때 미리 불러 두고, 버튼은 사용자가 직접 눌러야 나와요.
  const [ad, setAd] = useState(rewardedSupported() ? 'loading' : 'off') // loading | ready | off
  const [reloadKey, setReloadKey] = useState(0)
  useEffect(() => {
    if (!canMore || !rewardedSupported()) return
    setAd('loading')
    return preloadRewarded(AD.rewarded, { onLoaded: () => setAd('ready'), onFail: () => setAd('off') })
  }, [canMore, reloadKey])

  const watchAd = () => {
    if (ad !== 'ready') return
    setAd('loading')
    playRewarded(AD.rewarded, {
      onReward: onDrawMore, // 끝까지 봐서 보상을 받았을 때만 한 장을 더 줘요
      onClosed: () => setReloadKey((k) => k + 1),
      onFail: () => setAd('off'),
    })
  }

  const onShare = () => shareText(`오늘의 확언이에요. ${card.text.replace('\n', ' ')} - 이미 이뤘다 치고`)

  return (
    <div className="flex min-h-dvh flex-col">
      <PageTitle>오늘의 확언 카드</PageTitle>

      <div className="flex flex-1 flex-col px-5 pb-5">
        {justWrote && (
          <div className="mt-2 flex items-center gap-3 rounded-2xl bg-sage-tint px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-sage">
              <Check size={18} strokeWidth={2.6} className="text-white" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[15px] font-semibold">오늘도 끌어당겼어요</p>
              <p className="text-[13px] text-sage-ink">{streak}일 연속 기록 · 새싹이 한 뼘 자랐어요</p>
            </div>
          </div>
        )}

        {drawn ? (
          <div key={drawnCount} className="animate-card-in mt-4 rounded-3xl border border-line bg-white p-2 shadow-card">
            <div className="flex h-[384px] flex-col items-center rounded-[20px] border border-line bg-cream px-6 py-6 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-amber-tint">
                <Sun size={26} strokeWidth={1.6} className="text-amber" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-medium tracking-[0.08em] text-sub">오늘의 확언 · No.{card.no}</p>
              <p className="my-auto text-[27px] leading-[1.5] font-bold tracking-[-0.02em] whitespace-pre-line">{card.text}</p>
              <div className="h-px w-10 bg-amber/50" aria-hidden="true" />
              <p className="mt-3 text-xs text-sub">{dateLabel(today)} · 이미 이뤘다 치고</p>
            </div>
          </div>
        ) : (
          <button
            onClick={onDraw}
            className="mt-4 flex h-[400px] flex-col items-center justify-center gap-4 rounded-3xl border border-line bg-amber-tint shadow-card transition active:scale-[0.99]"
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
            <div className="mt-3 grid grid-cols-[3fr_2fr] gap-2">
              <button
                onClick={() => save({ text: card.text, no: card.no, dateText: dateLabel(today) })}
                disabled={busy}
                className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-amber-deep text-[15px] font-semibold text-white transition active:brightness-95 disabled:opacity-70"
              >
                <Download size={18} strokeWidth={2} aria-hidden="true" />
                {busy ? '만드는 중이에요' : '카드로 이미지 저장'}
              </button>
              <button
                onClick={onShare}
                className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-line bg-white text-[15px] font-medium transition active:bg-soft"
              >
                <Share2 size={18} strokeWidth={1.8} aria-hidden="true" />
                공유하기
              </button>
            </div>
            {canMore && ad !== 'off' && (
              <button
                onClick={watchAd}
                disabled={ad !== 'ready'}
                className="mt-2 flex h-12 items-center justify-center gap-2 rounded-xl border border-amber bg-amber-tint text-[15px] font-semibold text-amber-ink transition active:brightness-95 disabled:opacity-60"
              >
                <PlayCircle size={20} strokeWidth={1.8} aria-hidden="true" />
                {ad === 'ready' ? '광고 보고 한 장 더 뽑기' : '광고를 준비하고 있어요'}
              </button>
            )}
          </>
        )}

        <button onClick={onHome} className="mt-1 h-11 text-[15px] text-sub">
          홈으로 가기
        </button>

        <div className="mt-auto pt-3">
          <AdBanner />
        </div>
      </div>
      {sheet}
    </div>
  )
}
