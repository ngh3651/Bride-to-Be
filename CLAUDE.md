# Bride to Be — 예비 신부 드레스 쇼핑몰

## 프로젝트 개요
- 예비 신부가 드레스를 아이쇼핑하고, 마음에 드는 드레스/샵을 "투어백"에 담아
  피팅 예약까지 완료하는 웹 쇼핑몰
- SKT 교육 2일 미니 프로젝트. 발표용 데모 (실배포 X, 더미 데이터)
- 핵심 차별점: 투어백(장바구니 메타포), 예상 대여가 공개, 샵 자체를 쇼핑하는 경험

## 기술 스택
- Next.js (App Router) + TypeScript + Tailwind CSS
- 데이터: 더미 JSON (src/data/*.json) — 외부 API, 지도 SDK, DB 없음
- 상태: React Context (투어백, 찜, 예약) — 로컬 상태로만, 새로고침 유지는 localStorage
- 인증 없음 (로그인된 사용자 "김하은" 가정)

## 폴더 구조
- SKT 루트: 문서(CLAUDE.md, PRD.md, IA.md, user-scenario.md, personas.md) + 앱 코드(src/) 공존

## 문서 구조
- PRD.md — 제품 요구사항 (1페이지)
- IA.md — 화면 목록 + 이동 구조
- user-scenario.md — 전체 사용자 시나리오
- personas.md — 고객 페르소나 3인 (완료)
- .claude/agents/persona-review.md — 페르소나 리뷰 서브에이전트

## 개발 순서 (진행 상황)
- [x] STEP 1: 프로젝트 셋업 + 더미 데이터 스키마 + 공통 레이아웃(하단 탭)
- [x] STEP 2: 홈 탐색 피드 (드레스 그리드 + 스타일 필터)
- [x] STEP 3: 드레스 상세 (예상 대여가, 보유 샵, 투어백 담기)
- [x] STEP 4: 투어백 (샵 목록, 거리순 정렬)
- [x] STEP 5: 예약 플로우 (슬롯 선택 → 확정 → 완료)
  - persona-review FAIL 수정: 슬롯에 실제 날짜 표기(예: 화(7/7)), 예약/완료 화면에 예상 대여가 노출. 이지수 관련 용어 설명 FAIL은 STEP 8로 보류
- [x] STEP 6: 샵 탐색/상세 (S2)
- [x] STEP 7: 찜, 마이페이지, 예약 내역 (S3, S4)
- [x] STEP 8: 빈 상태 처리 (S5) + persona-review 게이트 + 데모 시나리오 점검
  - 이지수 FAIL 수정: 홈 스타일 필터 칩 탭 시 한 줄 실루엣 설명 노출
  - STEP 6 보류 엣지케이스 검증 결과: 샵 단위 담기 후 드레스 경유 항목만 제거해도 샵 카드는 유지됨 (기존 로직이 이미 정상 — 수정 불필요, Playwright로 확인만 함)
  - persona-review 최종 결과: 김하은 PASS, 박서연 PASS, 이지수 PASS (아래 "알려진 제한사항" 참고)
  - 전체 골든 패스 + S2~S5 Playwright 풀 스캔: 콘솔/네트워크 에러 없음, 전 라우트 200 확인

## 브랜드
- 브랜드명: Bride to Be
- 로고 컬러(포인트): #A8894F
- 로고 라인 기본색: #241F1B
- 헤더 배경: #F7F3EC / 하단 보더: #E7DECF
- 로고 서체: Cormorant Garamond (next/font/google, --font-cormorant) — 기존 한글 헤딩용 --font-serif(Noto Serif KR)와 별개
- 헤더 구조: 1fr auto 1fr 3열 그리드. 좌: 메뉴 트리거(자리만, 기능 미정) / 중앙: 로고 / 우: 투어백 아이콘+개수(shopCount 배지, /tourbag 링크)
- 기존 하단 탭 내비게이션은 유지, 헤더는 브랜딩 목적으로 추가된 것

## 데스크톱 반응형 (2026-07-02)
- 앱 셸 최대폭: max-w-md(448px, 모바일 전용) → max-w-screen-xl(1280px), 중앙 정렬 + 좌우 여백. body는 바깥 여백용 중립 배경(bg-stone-100) 유지
- 드레스 카드 그리드(홈 `/`, 샵상세 `/shops/[id]`, 찜 `/my/wishlist`): grid-cols-2 → sm:3 → lg:4 → xl:5. 카드 비율(aspect-[3/4])은 열 수와 무관하게 항상 고정 — Playwright로 전 구간 ratio 0.75 확인
- 샵 목록(`/shops`): grid-cols-1 → sm:2 → lg:3
- 단일 컬럼 콘텐츠(드레스상세/샵상세 정보영역/투어백/예약/마이/예약내역·상세)는 그리드 대상이 아니라서, lg 이상에서 max-w-2xl(또는 완료화면은 max-w-lg)로 내부 캡핑 — 1280px 셸 안에서도 카드가 과도하게 안 늘어나게
- 필터 칩 줄: overflow-x-auto + flex-wrap 유지 — 좁은 화면에서만 스크롤, 넓은 화면은 자연히 한 줄에 다 들어감
- Next.js dev indicator(좌하단 N 버튼) 제거: next.config.ts에 `devIndicators: false`
- 전역 스크롤바 숨김: globals.css에 `* { scrollbar-width: none }` + `*::-webkit-scrollbar { display: none }` (스크롤 기능 자체는 유지)
- 주의: next.config.ts 변경이나 전역 CSS 규칙 추가가 Turbopack dev 캐시에 안 잡히는 경우가 있었음(`.next` 삭제 후 재시작으로 해결) — 비슷한 증상 생기면 `.next` 캐시부터 의심할 것

## 드레스 상세 데스크톱 2단 레이아웃 (2026-07-02)
- `/dress/[id]`: lg+에서 `grid grid-cols-2 gap-12` — 왼쪽 이미지(`lg:sticky lg:top-24`, `lg:max-h-[65vh]`로 과대 확대 방지), 오른쪽 정보. md 이하는 기존 세로 스택으로 자연 폴백
- 보유 샵 카드마다 개별 [담기]/[담김 ✓] 토글 추가 — `addDress(dressId, [shopId])` / `removeItem(shopId, dressId)`로 정확히 그 (샵,드레스) 페어만 다룸(다른 드레스 경유로 담긴 동일 샵과 안 섞임)
- 하단 "전체 담기"는 `relatedShops.every(...)` 기준으로 "이 드레스의 모든 샵이 담겼는지"를 판정 — 부분만 담겨 있으면 "전체 담기"(나머지 채움), 다 담겨 있으면 "전체 담김 ✓(탭하면 전체 제거)"로 표시. 개별 담기와 전체 담기가 항상 같은 `items` 배열을 공유해 상태 불일치 없음
- 1280x800 기준 스크롤 없이 이미지+보유 샵+담기 버튼까지 한 화면에 들어오도록 이미지 높이·여백 튜닝 완료

## 홈 히어로 배너 + 전역 푸터 (2026-07-02)
- 홈(`/`) 흐름: 히어로(카피+CTA 2개+대표 드레스 이미지) → "지금 인기 있는 드레스" 큐레이션(가로 스크롤, dresses.json 앞 4개, `DressCard` 재사용) → 기존 필터+그리드(`#dress-list`) → 전역 푸터. 히어로의 [드레스 둘러보기]/큐레이션의 [전체 보기]는 `#dress-list` 앵커로 스크롤(메인 스크롤 컨테이너 자체가 내부 스크롤이라 `main`에 `scroll-smooth` 적용, 네이티브 해시 이동이 올바른 스크롤 조상으로 정상 동작함을 확인)
- `Footer` 컴포넌트를 루트 레이아웃의 `<main>` 안, `{children}` 바로 다음에 배치 — 페이지 콘텐츠와 함께 스크롤되며 모든 페이지 공통 적용됨. 하단 탭(`BottomNav`)은 `<main>` 바깥의 고정 형제 요소라 겹치지 않음(Playwright로 여러 페이지에서 확인)
- 푸터 톤: 딥 브라운(#241F1B, 로고 라인 컬러 재사용) 배경 + 골드(#A8894F) 워드마크 + 크림(#E7DECF) 텍스트 — 새 컬러 추가 없이 기존 브랜드 팔레트로만 구성. 쇼핑 컬럼(드레스/샵)은 실제 라우트라 진짜 링크로 연결, 도움말/고객센터는 실제 페이지가 없어 텍스트만(가짜 링크 아님). 할인율·리뷰수 등 실존하지 않는 수치는 넣지 않음

## DressCard 호버 애니메이션 (2026-07-02)
- `DressCard`(홈/샵상세/찜목록/홈 큐레이션 등 전부 공유)에 카드 lift(-translate-y-1) + 웜톤 커스텀 shadow, `DressImage` 래퍼에 group-hover 시 scale-105 — Link의 overflow-hidden에 잘려 "카드 프레임은 고정, 사진만 확대"로 보임(실제 `<img>`가 아니라 래퍼 div가 스케일되는 구조지만 시각 결과는 동일)
- 전부 `motion-safe:` variant로 감싸 `prefers-reduced-motion: reduce`에서는 완전히 비활성화(Playwright로 확인: translate/scale 모두 none 유지)
- Tailwind v4의 `hover:`는 기본적으로 `@media (hover: hover)`까지 같이 걸려서 터치 기기에서 자동으로 비활성화됨 — 별도 처리 불필요, 모바일 tap 네비게이션 정상 확인
- 참고: Tailwind v4는 translate/scale에 `transform` 대신 별도 CSS `translate`/`scale` 프로퍼티를 사용 — `getComputedStyle().transform`으로는 안 잡히니 디버깅 시 유의

## 결정 사항
- 지도 SDK 미사용: 거리는 더미 데이터에 숫자로 박아두고 텍스트 표시 ("2.1km")
- 예약 슬롯: 더미 (모든 샵 동일한 주간 슬롯 템플릿)
- 이미지: placeholder 서비스 또는 로컬 더미 이미지
- 로그인/회원가입 없음 (데모 시간 절약)

## 작업 규칙
- 각 STEP 완료 시 이 파일의 체크박스 갱신
- 화면 추가/변경 시 "personas.md의 세 명 중 누구 문제를 푸는가" 자문
- STEP 5, 8 완료 시점에 persona-review 에이전트 호출

## 알려진 제한사항 (데모 범위 내 의도적 보류)
- 드레스 상세/샵 상세의 스타일 뱃지에는 설명이 없음 — 홈 필터 칩에만 탭 시 한 줄 설명 적용됨. 초보자가 상세 화면에 바로 진입하면 여전히 용어만 보임
- 예약 슬롯 날짜는 "오늘 기준 다음 해당 요일"만 계산 — 예약을 취소 후 한참 지나 재조회하면 지난 슬롯 날짜가 다시 계산되어 원래 선택했던 날짜와 다를 수 있음 (Booking에는 요일·시간만 저장, 캘린더 날짜는 미저장)
- persona-review 서브에이전트 파일(.claude/agents/persona-review.md) 자체는 정상(frontmatter 유효, UTF-8, 위치 정상) — 원인은 파일이 세션 시작 "이후"에 생성됐기 때문. Claude Code는 프로젝트 서브에이전트를 세션 시작 시점에만 로드하며 중간에 다시 스캔하지 않음(`/agents`로 직접 만들 때만 즉시 반영). 다음 세션부터는 정식 호출 가능할 것으로 예상 — 실제 확인 필요
- 지도 SDK 미사용으로 거리는 고정 더미 숫자 — 실제 동선 최적화(여러 샵 방문 순서 자동 추천)는 없음
