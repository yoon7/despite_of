import { defineConfig } from '@apps-in-toss/web-framework/config'

// appName은 앱인토스 콘솔에 등록한 앱 이름(영문 식별자)과 똑같아야 업로드할 수 있어요.
// 지금 값은 임시 제안이에요. 콘솔 값과 다르면 바꿔 주세요.
export default defineConfig({
  appName: 'irwotda',
  brand: {
    primaryColor: '#C88A1E', // 브랜드 컬러
  },
  permissions: [],
  navigationBar: {
    withBackButton: true,
    withHomeButton: false,
  },
  webBundleDir: 'dist',
})
