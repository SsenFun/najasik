# 나자식키우기 — Claude Code 작업 지침

카카오톡 '습관방'에서 쓰는 루틴 RPG 웹앱. 배포: https://najasik.vercel.app (Vercel + Supabase + 카카오 로그인)

## 대화 규칙
- 항상 한국어로, 솔직하고 직설적으로 답한다.
- 디자인·기능 변경은 **미리보기(시안 2~3개)를 먼저** 보여주고, 사용자가 "적용해줘"라고 할 때만 실제 코드에 반영한다.
- 기준 관점: 이 앱을 1년째 매일 쓰는 사용자. 메인 화면은 깔끔하게, 밸런스는 꾸준함이 보상받게.
- **사용자 데이터(레벨·재화·기록·집 단계)는 절대 날리지 않는다.** 저장 구조를 바꿀 땐 추가만, 삭제·이름 변경은 마이그레이션 계획부터.
- 배포 후에는 습관방용 패치노트(✨새로 생긴 것 / 🔧바뀐 것 / 🐛고친 것 / 💬의견)를 짧게 써 준다.

## 구조
- `src/app.html` — 앱 원본 전체(HTML+CSS+JS 한 파일). 거의 모든 수정은 여기서 한다.
  - `/*TRIAL*/false` 표시는 체험판 스위치. 실사용 빌드에서는 반드시 false 그대로 둔다.
  - 집 그림: `HX` 번들(0 고시원 ~ 8 펜트하우스). `drawHome`/`roomL0~L6`/`roomHK`/`roomPH`를 HX로 연결.
- `src/splash_parts.py` — 로딩 화면.
- `fonts/` — Galmuri 폰트(빌드 시 app.html에 내장).
- `web/` — 배포용 부속 파일(카카오 로그인 API, Supabase 클라이언트, 서비스워커, 아이콘, DB 스키마).
- `design/` — 집 디자인 시안 원본과 결정 기록(`decisions.txt`). 참고용.
- `tests/` — 가짜 서버로 로그인·마을 흐름을 확인하는 테스트.

## 빌드 · 테스트
```
python3 build.py              # dist/ 에 index.html, sb.js, sw.js, api/, 아이콘 생성
cd tests && node server.js &  # dist/ 를 8790 포트로 서빙(가짜 Supabase)
node tw_slow.js               # 기대 결과: "alice sees bob true", "skip gate false login2 btn true", "[]"
```
- 테스트에는 Node와 Playwright(`npm i playwright && npx playwright install chromium`)가 필요하다.
- 큰 변경은 별도 브랜치 → Vercel 프리뷰 URL에서 카카오톡 인앱 브라우저로 확인 → main 병합.
- 비밀 키(SUPABASE_ANON_KEY, KAKAO_CLIENT_SECRET 등)는 Vercel 환경 변수에만 둔다. 코드에 넣지 않는다.
