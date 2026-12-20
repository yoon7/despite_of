// 출시용 빌드 전 점검: 테스트 광고 ID가 그대로 들어가면 검수에서 반려돼요.
import { existsSync, readFileSync } from 'node:fs'

const env = { ...process.env }
for (const f of ['.env', '.env.production', '.env.production.local']) {
  if (!existsSync(f)) continue
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (m && !(m[1] in process.env)) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}
const bad = ['VITE_AD_REWARDED_ID', 'VITE_AD_BANNER_ID'].filter((k) => !env[k] || env[k].startsWith('ait-ad-test'))
if (bad.length) {
  console.error(`\n출시용 빌드를 멈췄어요. 실제 광고 ID가 필요해요: ${bad.join(', ')}`)
  console.error('콘솔에서 발급받은 광고 그룹 ID를 .env.production 에 적어 주세요. (README 참고)')
  console.error('시험용 번들만 만들려면 npm run build:test 를 쓰세요.\n')
  process.exit(1)
}
