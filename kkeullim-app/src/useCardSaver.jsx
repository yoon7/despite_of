import { useEffect, useRef, useState } from 'react'
import { Download, X } from 'lucide-react'
import { makeCardBlob } from './cardImage'
import { Toast } from './components'
import { saveImageNative, useBackHandler } from './toss'

// 사용자가 '이미지 저장' 버튼을 직접 눌렀을 때만 만들어요.
// 토스 앱 안에서는 파일 저장 기능으로 저장하고, 그 밖의 브라우저에서는 내려받기 + 확인 시트를 보여줘요.
export function useCardSaver() {
  const [busy, setBusy] = useState(false)
  const [made, setMade] = useState(null) // { url, filename }  (브라우저에서만)
  const [toast, setToast] = useState('')
  const timer = useRef(0)

  useEffect(() => () => made && URL.revokeObjectURL(made.url), [made])
  useEffect(() => () => clearTimeout(timer.current), [])

  const say = (m) => {
    setToast(m)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 2600)
  }

  const save = async (card) => {
    if (busy) return
    setBusy(true)
    try {
      const blob = await makeCardBlob(card)
      const filename = `kkeullim-card-No${card.no}.png`
      if (await saveImageNative(blob, filename)) {
        say('카드 이미지를 저장했어요')
        return
      }
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      a.remove()
      setMade({ url, filename })
    } catch {
      say('저장하지 못했어요. 잠시 후 다시 눌러 주세요')
    } finally {
      setBusy(false)
    }
  }

  const sheet = (
    <>
      {made && <SaveSheet {...made} onClose={() => setMade(null)} />}
      <Toast message={toast} />
    </>
  )
  return { save, busy, sheet }
}

function SaveSheet({ url, filename, onClose }) {
  useBackHandler(() => {
    onClose()
  })
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-ink/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[390px] rounded-t-3xl bg-white px-5 pt-3 pb-6"
      >
        <div className="mx-auto h-1.5 w-10 rounded-full bg-line" />
        <div className="mt-3 flex items-center justify-between">
          <h2 id="save-title" className="text-lg font-bold">
            카드 이미지를 만들었어요
          </h2>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="-mr-2 flex size-11 items-center justify-center rounded-xl text-sub active:bg-soft"
          >
            <X size={22} />
          </button>
        </div>
        <img
          src={url}
          alt="저장할 확언 카드 이미지"
          className="mx-auto mt-3 w-[200px] rounded-xl border border-line shadow-card"
          style={{ aspectRatio: '4 / 5' }}
        />
        <p className="mt-3 text-center text-[13px] leading-[1.6] text-sub">
          저장이 시작되지 않았다면 아래 버튼을 눌러 주세요.
          <br />
          이미지를 길게 눌러도 저장할 수 있어요.
        </p>
        <a
          href={url}
          download={filename}
          className="mt-4 flex h-14 items-center justify-center gap-2 rounded-2xl bg-amber-deep text-[17px] font-semibold text-white active:brightness-95"
        >
          <Download size={20} strokeWidth={2} aria-hidden="true" />
          이미지 저장하기
        </a>
      </div>
    </div>
  )
}
