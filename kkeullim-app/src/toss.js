// 앱인토스 SDK 연결부. 토스 앱 밖(일반 브라우저)에서도 화면이 깨지지 않도록 모든 호출을 감싸요.
import { useEffect, useRef } from 'react'
import {
  Storage,
  User,
  TossAds,
  Share,
  graniteEvent,
  closeView,
  loadFullScreenAd,
  showFullScreenAd,
  saveBase64Data,
} from '@apps-in-toss/web-framework'

// 미리보기(시안 공유용) 빌드에서만 켜지는 시뮬레이션. 실제 출시 빌드에서는 항상 꺼져 있어요.
export const PREVIEW = import.meta.env.VITE_PREVIEW === '1'

// ───────── 저장소 ─────────
// 토스 앱 안에서는 SDK 저장소를, 그 밖에서는 localStorage를 써요.
export async function storageGet(key) {
  try {
    const v = await Storage.getItem(key)
    if (v !== undefined) return v
  } catch {
    /* 토스 앱 밖이에요 */
  }
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export async function storageSet(key, value) {
  try {
    await Storage.setItem(key, value)
    return
  } catch {
    /* 토스 앱 밖이에요 */
  }
  try {
    localStorage.setItem(key, value)
  } catch {
    /* 저장 공간이 없어도 앱은 계속 써요 */
  }
}

// ───────── 사용자 식별키 ─────────
export async function getUserKey() {
  try {
    const r = await User.getAnonymousKey()
    return r?.type === 'HASH' ? r.hash : null
  } catch {
    return null
  }
}

// ───────── 뒤로가기 ─────────
// 화면마다 '뒤로가기를 누르면 무엇을 할지'를 쌓아 두고, 맨 위의 것만 실행해요.
// 아무것도 처리할 게 없는 첫 화면에서는 미니앱을 닫아요.
const backStack = []
let backBound = false

function bindBack() {
  if (backBound) return
  backBound = true
  try {
    graniteEvent.addEventListener('backEvent', {
      onEvent: () => {
        const top = backStack[backStack.length - 1]
        if (top && top() !== false) return
        try {
          void closeView()
        } catch {
          /* 토스 앱 밖에서는 닫을 수 없어요 */
        }
      },
      onError: () => {},
    })
  } catch {
    /* 토스 앱 밖이에요 */
  }
}

// handler가 false를 돌려주면 '처리할 게 없다'는 뜻이라 미니앱을 닫아요.
export function useBackHandler(handler, active = true) {
  const ref = useRef(handler)
  ref.current = handler
  useEffect(() => {
    if (!active) return
    bindBack()
    const fn = () => ref.current()
    backStack.push(fn)
    return () => {
      const i = backStack.lastIndexOf(fn)
      if (i >= 0) backStack.splice(i, 1)
    }
  }, [active])
}

// ───────── 배너 광고 ─────────
let bannerReady = null
export function initBanner() {
  if (!bannerReady) {
    bannerReady = new Promise((resolve) => {
      try {
        if (!TossAds.initialize.isSupported()) return resolve(false)
        TossAds.initialize({
          callbacks: { onInitialized: () => resolve(true), onInitializationFailed: () => resolve(false) },
        })
      } catch {
        resolve(false)
      }
    })
  }
  return bannerReady
}

export function attachBanner(adGroupId, el, { onNoFill, onRendered } = {}) {
  try {
    const r = TossAds.attachBanner(adGroupId, el, {
      theme: 'light', // 이 앱은 라이트 모드만 써요
      tone: 'blackAndWhite',
      variant: 'card',
      callbacks: { onNoFill, onAdFailedToRender: onNoFill, onAdRendered: onRendered },
    })
    return () => r?.destroy?.()
  } catch {
    onNoFill?.()
    return () => {}
  }
}

// ───────── 보상형 광고 ─────────
export function rewardedSupported() {
  if (PREVIEW) return true
  try {
    return loadFullScreenAd.isSupported() && showFullScreenAd.isSupported()
  } catch {
    return false
  }
}

// 광고를 미리 불러둬요. 반환값은 정리 함수예요.
export function preloadRewarded(adGroupId, { onLoaded, onFail }) {
  if (PREVIEW) {
    const t = setTimeout(onLoaded, 600)
    return () => clearTimeout(t)
  }
  try {
    const off = loadFullScreenAd({
      options: { adGroupId },
      onEvent: (e) => e.type === 'loaded' && onLoaded(),
      onError: () => onFail(),
    })
    return () => off?.()
  } catch {
    onFail()
    return () => {}
  }
}

// 광고를 보여주고, 끝까지 봐서 보상을 받았을 때만 onReward를 불러요.
export function playRewarded(adGroupId, { onReward, onClosed, onFail }) {
  if (PREVIEW) {
    onReward()
    onClosed()
    return
  }
  let rewarded = false
  try {
    showFullScreenAd({
      options: { adGroupId },
      onEvent: (e) => {
        if (e.type === 'userEarnedReward') {
          rewarded = true
          onReward()
        } else if (e.type === 'dismissed') {
          onClosed(rewarded)
        } else if (e.type === 'failedToShow') {
          onFail()
        }
      },
      onError: () => onFail(),
    })
  } catch {
    onFail()
  }
}

// ───────── 이미지 저장 · 공유 ─────────
const blobToBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1])
    r.onerror = reject
    r.readAsDataURL(blob)
  })

// 토스 앱 안: 파일 저장 기능을 써요. 성공하면 true, 못 쓰는 환경이면 false를 돌려줘요.
export async function saveImageNative(blob, fileName) {
  try {
    await saveBase64Data({ data: await blobToBase64(blob), fileName, mimeType: 'image/png' })
    return true
  } catch {
    return false
  }
}

export async function shareText(message) {
  try {
    await Share.sendMessage({ message })
    return
  } catch {
    /* 토스 앱 밖이에요 */
  }
  try {
    await navigator.share?.({ text: message })
  } catch {
    /* 공유를 닫아도 괜찮아요 */
  }
}
