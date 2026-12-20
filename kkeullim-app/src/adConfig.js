// 광고 그룹 ID는 코드에 적지 않고 환경 파일에서 읽어요.
// - 출시용(npm run build): .env.production 의 실제 ID
// - 시험용(npm run build:test, npm run dev, 미리보기): 토스 테스트 ID가 든 .env.testads / .env.development / .env.preview
// 출시 번들에 테스트 ID 문자열이 들어가면 콘솔이 반려해서, 테스트 ID는 이 파일에 적지 않아요.
const env = import.meta.env

export const AD = {
  rewarded: env.VITE_AD_REWARDED_ID || '',
  banner: env.VITE_AD_BANNER_ID || '',
}
