import { useEffect, useRef, useState } from 'react'
import { House, CalendarDays } from 'lucide-react'
import { AD } from './adConfig'
import { PREVIEW, initBanner, attachBanner } from './toss'

export function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-card shadow-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}

export function PrimaryButton({ className = '', children, ...rest }) {
  return (
    <button
      className={`flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-amber-deep text-[17px] font-semibold text-white transition active:scale-[0.99] active:brightness-95 disabled:bg-line disabled:text-sub ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

// 화면 제목. 뒤로가기는 앱인토스 상단 바의 버튼 하나만 써요. (앱에서 따로 만들지 않아요)
export function PageTitle({ children }) {
  return <p className="px-5 pt-4 text-base font-semibold">{children}</p>
}

export function TabBar({ active, onChange }) {
  const tabs = [
    { id: 'home', label: '오늘', Icon: House },
    { id: 'records', label: '기록', Icon: CalendarDays },
  ]
  return (
    <nav
      aria-label="하단 메뉴"
      className="fixed left-1/2 z-20 w-[min(calc(100vw-32px),358px)] -translate-x-1/2"
      style={{ bottom: 'max(16px, env(safe-area-inset-bottom))' }}
    >
      <div className="flex h-16 items-center gap-1 rounded-full border border-line bg-white/95 p-1.5 shadow-[0_6px_20px_rgba(30,35,32,0.08)] backdrop-blur-md">
        {tabs.map(({ id, label, Icon }) => {
          const on = active === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              aria-current={on ? 'page' : undefined}
              className={`flex h-full flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-xs transition ${
                on ? 'bg-amber-tint font-semibold text-amber-ink' : 'font-medium text-sub active:bg-soft'
              }`}
            >
              <Icon size={22} strokeWidth={on ? 2.2 : 1.8} className={on ? 'text-amber' : ''} />
              {label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

// 배너 광고. 광고가 없거나 불러오지 못하면 자리를 접어서 화면이 비어 보이지 않게 해요.
export function AdBanner() {
  const box = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (PREVIEW) return
    let alive = true
    let detach = () => {}
    initBanner().then((ok) => {
      if (!alive || !ok || !box.current) return
      detach = attachBanner(AD.banner, box.current, {
        onRendered: () => alive && setShown(true),
        onNoFill: () => alive && setShown(false),
      })
    })
    return () => {
      alive = false
      detach()
    }
  }, [])

  if (PREVIEW) {
    return (
      <div role="note" className="relative flex h-[88px] items-center justify-center rounded-xl border border-dashed border-line bg-soft text-xs text-sub">
        <span className="absolute top-1.5 left-2 rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-sub">광고</span>
        배너 광고 자리 (미리보기)
      </div>
    )
  }
  // 광고가 붙는 요소는 안을 비워 둬야 해요.
  return <div ref={box} className={`w-full ${shown ? '' : 'h-0 overflow-hidden'}`} />
}

// 잠깐 보였다 사라지는 안내. 저장이 끝났다는 걸 알려줄 때 써요.
export function Toast({ message }) {
  if (!message) return null
  return (
    <div
      role="status"
      className="fixed left-1/2 z-40 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-white shadow-[0_6px_20px_rgba(30,35,32,0.2)]"
      style={{ bottom: 'max(96px, calc(env(safe-area-inset-bottom) + 80px))' }}
    >
      {message}
    </div>
  )
}
