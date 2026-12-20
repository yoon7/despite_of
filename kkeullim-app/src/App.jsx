import { useEffect, useState } from 'react'
import { TabBar } from './components'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import Write from './screens/Write'
import AffirmationCard from './screens/AffirmationCard'
import Records from './screens/Records'
import { MAX_EXTRA_DRAWS } from './data'
import { useBackHandler } from './toss'
import { usePersistedState, todayKey, streakOf, hasLine, collectionOf } from './store'

// 화면: onboarding → home ⇄ write → card, 탭: home / records
// 사용자가 버튼을 직접 누를 때만 다음 화면으로 넘어가요. 자동으로 뜨는 팝업은 없어요.
export default function App() {
  const [state, update] = usePersistedState()
  const [nav, setNav] = useState(null) // null이면 저장된 값을 보고 첫 화면을 정해요
  const [today, setToday] = useState(todayKey)
  const [line, setLine] = useState('')
  const [grow, setGrow] = useState(false) // 한 줄을 쓴 직후 홈에서 새싹이 자라는 연출
  const [justWrote, setJustWrote] = useState(false)

  // 앱을 켜 둔 채 날짜가 바뀌어도 새 하루로 넘어가요.
  useEffect(() => {
    const sync = () => setToday(todayKey())
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  const screen = nav ?? (state?.wish ? 'home' : 'onboarding')

  // 앱인토스 상단 바의 뒤로가기: 안쪽 화면이면 홈으로, 첫 화면이면 미니앱을 닫아요.
  useBackHandler(() => {
    if (screen === 'home' || (screen === 'onboarding' && !state?.wish)) return false
    go('home')
  })

  if (!state) return <div className="min-h-dvh bg-page" aria-busy="true" />

  const entry = state.entries[today]
  const written = hasLine(entry)
  const drawnCount = entry?.drawn ?? 0
  const streak = streakOf(state.entries, today)
  const collection = collectionOf(state)

  function go(s) {
    setNav(s)
    window.scrollTo(0, 0)
  }

  const setEntry = (patch) =>
    update((s) => ({ ...s, entries: { ...s.entries, [today]: { line: '', drawn: 0, ...s.entries[today], ...patch } } }))

  const start = (wish) => {
    update((s) => ({ ...s, wish, startDate: s.startDate || today }))
    go('home')
  }

  const openWrite = () => {
    setLine(entry?.line ?? '')
    go('write')
  }

  const finishWrite = () => {
    if (!written) setGrow(true)
    setEntry({ line: line.trim() })
    setJustWrote(true)
    go('card')
  }

  const draw = () => setEntry({ drawn: Math.max(1, drawnCount) })
  const drawMore = () => setEntry({ drawn: Math.min(drawnCount + 1, 1 + MAX_EXTRA_DRAWS) })

  const showTabs = screen === 'home' || screen === 'records'

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-page pt-[env(safe-area-inset-top)]">
      {/* 플로팅 탭바에 카드가 가리지 않도록 아래 여백을 넉넉히 둬요 */}
      <main key={screen} className={`animate-screen-in flex-1 ${showTabs ? 'pb-28' : ''}`}>
        {(screen === 'onboarding' || screen === 'wish') && (
          <Onboarding initialWish={state.wish} editing={screen === 'wish'} onStart={start} />
        )}
        {screen === 'home' && (
          <Home
            today={today}
            wish={state.wish}
            startDate={state.startDate || today}
            entries={state.entries}
            streak={streak}
            grow={grow}
            onGrown={() => setGrow(false)}
            written={written}
            drawn={drawnCount > 0}
            cardCount={collection.length}
            onWrite={openWrite}
            onEditWish={() => go('wish')}
            onCard={() => {
              setJustWrote(false)
              go('card')
            }}
          />
        )}
        {screen === 'write' && (
          <Write wish={state.wish} line={line} setLine={setLine} onDone={finishWrite} />
        )}
        {screen === 'card' && (
          <AffirmationCard
            today={today}
            seed={state.seed}
            streak={streak}
            justWrote={justWrote}
            drawnCount={drawnCount}
            onDraw={draw}
            onDrawMore={drawMore}
            onHome={() => go('home')}
          />
        )}
        {screen === 'records' && <Records today={today} state={state} collection={collection} />}
      </main>
      {showTabs && <TabBar active={screen} onChange={go} />}
    </div>
  )
}
