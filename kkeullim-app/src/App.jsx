import { useState } from 'react'
import { TabBar } from './components'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import Write from './screens/Write'
import AffirmationCard from './screens/AffirmationCard'
import Records from './screens/Records'

// 화면: onboarding → home ⇄ write → card, 탭: home / records
export default function App() {
  const [screen, setScreen] = useState('onboarding')
  const [wish, setWish] = useState('올해 원하는 회사에 합격하기')
  const [alarm, setAlarm] = useState('밤 10시')
  const [line, setLine] = useState('')
  const [written, setWritten] = useState(false)
  const [drawn, setDrawn] = useState(false)
  const [justWrote, setJustWrote] = useState(false)

  const baseStreak = 12
  const streak = baseStreak + (written ? 1 : 0)

  const go = (s) => {
    setScreen(s)
    window.scrollTo(0, 0)
  }

  const showTabs = screen === 'home' || screen === 'records'

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-cream">
      <main className="flex-1">
        {screen === 'onboarding' && (
          <Onboarding wish={wish} setWish={setWish} alarm={alarm} setAlarm={setAlarm} onStart={() => go('home')} />
        )}
        {screen === 'home' && (
          <Home
            wish={wish}
            streak={streak}
            daysSinceStart={14}
            written={written}
            drawn={drawn}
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
            setDrawn={setDrawn}
            onHome={() => go('home')}
          />
        )}
        {screen === 'records' && <Records written={written} todayLine={line} />}
      </main>
      {showTabs && <TabBar active={screen} onChange={go} />}
    </div>
  )
}
