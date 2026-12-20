import { Sunrise, Bell } from 'lucide-react'
import { Card, PrimaryButton } from '../components'
import { ALARM_TIMES, ALARM_NONE } from '../data'

const WISH_MAX = 30

export default function Onboarding({ wish, setWish, alarm, setAlarm, onStart }) {
  return (
    <div className="flex min-h-dvh flex-col px-5 pt-12 pb-6">
      <header className="flex items-center gap-2.5">
        <span className="flex size-10 items-center justify-center rounded-full bg-amber-tint">
          <Sunrise size={22} strokeWidth={1.8} className="text-amber" aria-hidden="true" />
        </span>
        <span className="text-base font-semibold">오늘의 끌림</span>
        <span className="ml-auto text-[13px] text-sub">1 / 2</span>
      </header>

      <h1 className="mt-10 text-[28px] leading-[1.4] font-bold">
        이뤄질 일을
        <br />
        미리 감사해 볼까요?
      </h1>
      <p className="mt-3 text-base leading-[1.6] text-sub">
        하루 1분, 이미 이뤄진 것처럼 한 줄을 쓰면
        <br />
        마음이 그쪽으로 기울기 시작해요.
      </p>

      <div className="mt-8 flex flex-col gap-3">
        <Card className="p-5">
          <label htmlFor="wish" className="text-[15px] font-semibold">
            나의 소원 하나
          </label>
          <input
            id="wish"
            value={wish}
            maxLength={WISH_MAX}
            onChange={(e) => setWish(e.target.value)}
            placeholder="예) 올해 원하는 회사에 합격하기"
            className="mt-3 h-14 w-full rounded-xl border border-transparent bg-soft px-4 text-[17px] text-ink placeholder:text-sub focus:border-amber focus:bg-white focus:outline-none"
          />
          <div className="mt-2 flex justify-between text-[13px] text-sub">
            <span>{wish.trim() ? '하나만 적어요. 나중에 바꿀 수 있어요.' : '소원을 한 줄 적으면 시작할 수 있어요.'}</span>
            <span aria-live="polite">
              {wish.length} / {WISH_MAX}
            </span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2">
            <Bell size={18} strokeWidth={1.8} className="text-sub" aria-hidden="true" />
            <span id="alarm-label" className="text-[15px] font-semibold">
              매일 알림 받을 시간
            </span>
          </div>
          <div role="radiogroup" aria-labelledby="alarm-label">
          <div className="mt-3 grid grid-cols-3 gap-2">
            {ALARM_TIMES.map((t) => {
              const on = alarm === t
              return (
                <button
                  key={t}
                  role="radio"
                  aria-checked={on}
                  onClick={() => setAlarm(t)}
                  className={`h-12 rounded-xl border text-[15px] transition ${
                    on
                      ? 'border-amber bg-amber-tint font-semibold text-amber-ink'
                      : 'border-line bg-white font-medium text-ink active:bg-soft'
                  }`}
                >
                  {t}
                </button>
              )
            })}
          </div>
          <button
            role="radio"
            aria-checked={alarm === ALARM_NONE}
            onClick={() => setAlarm(ALARM_NONE)}
            className={`mt-2 h-12 w-full rounded-xl border text-[15px] transition ${
              alarm === ALARM_NONE
                ? 'border-amber bg-amber-tint font-semibold text-amber-ink'
                : 'border-line bg-white font-medium text-ink active:bg-soft'
            }`}
          >
            {ALARM_NONE}
          </button>
          </div>
          <p className="mt-3 text-[13px] leading-[1.6] text-sub" aria-live="polite">
            {alarm === null && '알림은 선택이에요. 나중에 언제든 바꿀 수 있어요.'}
            {alarm === ALARM_NONE && '알림 없이도 언제든 카드를 뽑을 수 있어요.'}
            {alarm && alarm !== ALARM_NONE && `매일 ${alarm}에 오늘의 확언 카드를 알려드려요.`}
          </p>
        </Card>
      </div>

      <div className="mt-auto pt-8">
        <PrimaryButton onClick={onStart} disabled={!wish.trim()}>
          시작하기
        </PrimaryButton>
      </div>
    </div>
  )
}
