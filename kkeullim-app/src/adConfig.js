// 광고 그룹 ID. 개발·테스트 중에는 토스가 제공하는 테스트 ID를, 출시 때는 콘솔에서 발급받은 실제 ID를 써요.
// 실제 ID는 .env.production 파일에 적어요. (README의 '출시 전 체크' 참고)
const TEST = { rewarded: 'ait-ad-test-rewarded-id', banner: 'ait-ad-test-banner-id' }
const env = import.meta.env

export const AD = {
  rewarded: env.VITE_AD_REWARDED_ID || TEST.rewarded,
  banner: env.VITE_AD_BANNER_ID || TEST.banner,
}
export const USING_TEST_ADS = AD.rewarded === TEST.rewarded || AD.banner === TEST.banner
