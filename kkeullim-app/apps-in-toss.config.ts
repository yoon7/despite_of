import { defineConfig } from '@apps-in-toss/web-framework/config'

// appName은 앱인토스 콘솔에 등록한 앱 이름(영문 식별자)과 똑같아야 업로드할 수 있어요.
// 콘솔에서 정한 값으로 꼭 바꿔 주세요.
export default defineConfig({
  appName: 'kkeullim',
  permissions: [],
  navigationBar: {
    withBackButton: true,
    withHomeButton: false,
  },
  webBundleDir: 'dist',
})
