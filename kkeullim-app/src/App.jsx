import { useState } from 'react'
import { TabBar } from './components'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import Write from './screens/Write'
import AffirmationCard from './screens/AffirmationCard'
import Records from './screens/Records'
import { AFFIRMATIONS, BASE_STREAK, TODAY, cardIndexFor, seedCollection } from './data'

// 화면: onboarding → home ⇄ write → card, 탭: home / records
// 사용자가 버튼을 직접 누를 때만 다음 화면으로 넘어가요. 자동으로 뜨는 팝업은 없어요.
export default function App() {
  const [screen, setScreen] = useState('onboarding')
  const [wish, setWish] = useState('올해 원하는 회사에 합격하기')
  const [alarm, setAlarm] = useState(null) // 처음에는 아무것도 고르지 않아요 (알림은 선택)
  const [line, setLine] = useState('')
  const [written, setWritten] = useState(false)
  const [grow, setGrow] = useState(false) // 한 줄을 쓴 직후 홈에서 새싹이 자라는 연출
  const [justWrote, setJustWrote] = useState(false)
  const [drawn, setDrawn] = useState(false)
  const [extra, setExtra] = useState(0) // '광고 보고 한 장 더'로 뽑은 횟수
  const [cardKey, setCardKey] = useState(0)
  const [collection, setCollection] = useState(seedCollection)

  const cardIdx = cardIndexFor(TODAY, extra) // 오늘 보여줄 카드
  const streak = BASE_STREAK + (written ? 1 : 0)

  const go = (s) => {
    setScreen(s)
    window.scrollTo(0, 0)
  }

  const collect = (idx) => {
    const a = AFFIRMATIONS[idx]
    setCollection((list) =>
      list.some((c) => c.day === TODAY && c.no === a.no)
        ? list
        : [...list, { id: `today-${a.no}`, day: TODAY, no: a.no, text: a.text }],
    )
  }

  const draw = () => {
    setDrawn(true)
    collect(cardIndexFor(TODAY, 0))
  }

  const drawMore = () => {
    const next = extra + 1
    setExtra(next)
    setCardKey((k) => k + 1)
    collect(cardIndexFor(TODAY, next))
  }

  const showTabs = screen === 'home' || screen === 'records'
  const cardCount = collection.length

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-page pt-[env(safe-area-inset-top)]">
      {/* 플로팅 탭바에 카드가 가리지 않도록 아래 여백을 넉넉히 둬요 */}
      <main key={screen} className={`animate-screen-in flex-1 ${showTabs ? 'pb-28' : ''}`}>
        {screen === 'onboarding' && (
          <Onboarding wish={wish} setWish={setWish} alarm={alarm} setAlarm={setAlarm} onStart={() => go('home')} />
        )}
        {screen === 'home' && (
          <Home
            wish={wish}
            streak={streak}
            grow={grow}
            onGrown={() => setGrow(false)}
            daysSinceStart={14}
            written={written}
            drawn={drawn}
            cardCount={cardCount}
            onWrite={() => go('write')}
            onCard={() => {
              setJustWrote(false)
              go('card')
            }}
          />
        )}
        {screen === 'write' && (
          <Write
            wish={wish}
            line={line}
            setLine={setLine}
            onBack={() => go('home')}
            onDone={() => {
              if (!written) setGrow(true)
              setWritten(true)
              setJustWrote(true)
              go('card')
            }}
          />
        )}
        {screen === 'card' && (
          <AffirmationCard
            streak={streak}
            justWrote={justWrote}
            drawn={drawn}
            cardIdx={cardIdx}
            cardKey={cardKey}
            onDraw={draw}
            onDrawMore={drawMore}
            onHome={() => go('home')}
          />
        )}
        {screen === 'records' && <Records written={written} todayLine={line} collection={collection} />}
      </main>
      {showTabs && <TabBar active={screen} onChange={go} />}
    </div>
  )
}
