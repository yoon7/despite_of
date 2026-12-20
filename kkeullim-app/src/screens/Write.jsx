import { Lightbulb, Quote } from 'lucide-react'
import { Card, PrimaryButton, TopBar } from '../components'
import { LINE_EXAMPLES } from '../data'

const LINE_MAX = 50

export default function Write({ wish, line, setLine, onBack, onDone }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar title="오늘의 한 줄" onBack={onBack} />

      <div className="flex flex-1 flex-col px-5 pb-6">
        <h1 className="mt-4 text-2xl leading-[1.45] font-bold">
          소원이 이미 이뤄졌다고
          <br />
          상상해 보세요
        </h1>
        <p className="mt-2 text-[15px] leading-[1.6] text-sub">과거형으로, 감사하는 마음을 담아 써요.</p>

        <div className="mt-5 flex items-center gap-2 self-start rounded-full bg-amber-tint px-3.5 py-2 text-[13px] text-amber-ink">
          <Quote size={14} strokeWidth={2} aria-hidden="true" />
          <span>
            <b className="font-semibold">나의 소원</b> · {wish}
          </span>
        </div>

        <Card className="mt-4 p-4">
          <label htmlFor="line" className="sr-only">
            이뤄진 것처럼 한 줄 쓰기
          </label>
          <textarea
            id="line"
            rows={4}
            value={line}
            maxLength={LINE_MAX}
            onChange={(e) => setLine(e.target.value)}
            placeholder="예) 첫 출근길, 사원증을 목에 걸고 웃고 있어요. 정말 감사해요."
            className="w-full resize-none rounded-xl border border-transparent bg-soft p-4 text-[17px] leading-[1.6] font-medium text-ink placeholder:font-normal placeholder:text-sub focus:border-amber focus:bg-white focus:outline-none"
          />
          <div className="mt-2 flex justify-between text-[13px] text-sub" aria-live="polite">
            <span>{line.trim() ? '' : '한 줄을 적으면 마칠 수 있어요.'}</span>
            <span>
              {line.length} / {LINE_MAX}
            </span>
          </div>
        </Card>

        <div className="mt-6 flex items-center gap-1.5">
          <Lightbulb size={16} strokeWidth={1.8} className="text-amber" aria-hidden="true" />
          <h2 className="text-[14px] font-semibold">막막하다면 이렇게 시작해 보세요</h2>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {LINE_EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => setLine(ex)}
              className="min-h-12 rounded-xl border border-line bg-white px-4 py-3 text-left text-[15px] text-ink transition active:bg-soft"
            >
              “{ex}”
            </button>
          ))}
        </div>

        <div className="mt-auto pt-8">
          <PrimaryButton onClick={onDone} disabled={!line.trim()}>
            다 썼어요
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}
