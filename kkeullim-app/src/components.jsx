import { House, CalendarDays, ChevronLeft } from 'lucide-react'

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

export function TopBar({ title, onBack }) {
  return (
    <div className="flex h-14 items-center gap-1 px-2">
      <button
        onClick={onBack}
        aria-label="뒤로 가기"
        className="flex size-11 items-center justify-center rounded-xl text-ink transition active:bg-soft"
      >
        <ChevronLeft size={24} strokeWidth={2} />
      </button>
      <span className="text-base font-semibold">{title}</span>
    </div>
  )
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

export function AdBanner() {
  return (
    <div
      role="note"
      aria-label="광고 영역"
      className="flex h-14 items-center justify-center rounded-xl border border-dashed border-line bg-soft text-xs text-sub"
    >
      배너 광고 영역 (320×50)
    </div>
  )
}
