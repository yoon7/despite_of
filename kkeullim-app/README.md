# 오늘의 끌림 (앱인토스 미니앱 UI)

React + Tailwind CSS + Lucide로 만든 화면 시안입니다. 라이트 모드 전용, 390px 모바일 기준.

## 실행

```bash
npm install
npm run dev     # 개발 서버
npm run build   # dist/ 에 결과물 생성
```

## 구조

- `src/index.css` 디자인 토큰 (색, 폰트, 그림자)
- `src/components.jsx` 공통 카드, 버튼, 상단바, 탭바, 광고 자리
- `src/screens/` 시작 · 홈 · 한 줄 쓰기 · 확언 카드 · 기록
- `src/data.js` 시안용 예시 데이터 (확언 문장, 예시 문장 등)
