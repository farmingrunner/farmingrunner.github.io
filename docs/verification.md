# 홈페이지 검증 기록

## 2026-12-06 — 자본의 지배자들 추가

- 자동 시험: 영문·국문 HTML을 파싱하고 각 페이지에 도서 카드 3개, 신규 교보문고 링크, 정상 디코딩되는 표지가 있는지 확인했다.
- 실제 환경: GitHub main에서 기존 페이지를 가져와 수정했다. 배포 후 공개 페이지 확인은 아직 진행 중이다.
- 독립 대조: 사용자가 제공한 표지와 교보문고 상품 소개에서 도서명, 원서 연도, 저자 및 옮긴이를 대조했다. 영어판 페이지에는 Korean Edition을 명시했다.
- 확인하지 못한 사항: 공개 사이트 렌더링 및 구매 링크 클릭 테스트. 기존 국문 1·2권 링크는 그대로 유지했다.

- 추가 검증: 기존 1·2권 카드 HTML 및 영상 이후 섹션이 수정 전과 동일함을 비교했고 Git diff 검사도 통과했다.
- 배포 결과: GitHub 연결의 쓰기 API가 403으로 거부되고, 직접 Git push는 인증정보가 없어 실패했다. 원격 main 변경은 확인되지 않았다.

## 배포 재검증 (GitHub 연결 후)

- GitHub Organization 앱 설치에서 저장소 접근을 확인했다. main 커밋 59a76fe309e0a8e3ac369b9761cdbc5dab711140에 영문·국문 파일을 함께 반영했다.
- 실제 환경: 공개 영문 및 국문 홈페이지의 HTTP 응답 200을 확인했고, 캐시 갱신 요청으로 각 페이지에서 신규 도서 카드와 교보문고 링크가 제공되는 것을 확인했다.
- 미확인: 실제 화면의 시각적 렌더링 및 구매 완료 과정은 직접 시험하지 않았다.

## 2026-12-06 — Google Analytics 4 설치

- 자동 시험: 영문·국문에 측정 ID G-HC6J9T7V6H 태그가 각각 1회 있는지 확인했다. 태그를 제거한 HTML이 이전 원본과 완전히 일치하며 기존 도서 구매 링크 3개씩을 보존했다.
- 실제 환경: main 커밋 7929f572cf7f1818716f4f3a40a51ace491b95af 배포 후 두 공개 URL에서 HTTP 200과 정확한 태그를 확인했다.
- 독립 대조: 사용자 화면의 웹 스트림 URL, 측정 ID, Enhanced measurement 활성 상태를 확인했다. 외부 링크 클릭은 GA4 기본 Enhanced measurement의 click 이벤트와 link_url로 구분한다. 광고 개인화 신호는 비활성화했다.
- 미확인: Google Analytics 관리자 실시간 보고서의 실제 데이터 수신 및 클릭 집계. 관리 화면 접근 권한이 없어 직접 조회하지 못했다.

## 2026-12-07 — 모바일 개선 영상
- 자동 시험: 두 HTML에서 Lumi 섹션 외의 내용이 완전히 동일하며 각각 9개 개선본 카드와 고지문구가 있는지 대조.
- 실제 환경: Buffer에서 X 9편 및 YouTube 3편의 sent 상태 및 고유 링크 확인. YouTube 6편은 일일 게시 한도로 예약 처리.
- 독립 대조: 각 영상 코드와 승인된 모바일 개선본을 연결한 게시 ID 및 실제 공개 URL을 매칭. 미공개 YouTube 링크는 추정하지 않고 X 링크 이용.
- 미확인: 배포 후 실제 재생 및 예약 YouTube 영상 게시 결과. 공개 URL 확인 후 X 링크를 내장 YouTube로 교체 가능.

## Community 섹션 검증
- 각 HTML에 Community 섹션 1회, GA4 유지, 기존 Lumi 개선본 영상 영역 동일, 공개 mailto 제거, 공식 SNS 링크 및 영문·국문 문의 안내 확인. 모바일 반응형 CSS 포함. 실제 플랫폼 DM 수신 설정은 확인하지 못함.

- 문의 상단 이동: 두 언어 모두 contact ID 1회, 도서 영역보다 앞, 히어로·메뉴·푸터 링크 연결, 기존 영상 영역 동일 및 공개 mailto 없음 확인.

- 2026-12-07 간결화: 자동 HTML 속성 대조로 두 페이지의 모든 이미지 src 및 링크 href 순서와 값이 이전과 동일함을 확인. 문의 ID 1개와 SNS 버튼 3개, GA4, 개인정보 주의문구 유지, mailto 없음. 독립 대조: 문의·Community·히어로 CTA 외 섹션 HTML 동일. 실제 배포 및 모바일 렌더링은 별도 확인, 로그인 및 실제 구독/DM 전송은 시험하지 않음.

- 상단 SNS 아이콘: 자동 검증에서 추가 CSS 및 헤더 요소를 제거하면 직전 HTML과 완전히 동일. 독립 대조로 기존 하단 공식 SNS URL 및 SVG 3개를 그대로 재사용. 실제 공개 배포 확인은 별도 진행. 로그인·구독·DM 및 실기기 테스트는 하지 않음.


## 2026-12-08 퀴즈 헤더 및 이벤트 사전 안내
- 자동 시험: 퀴즈 목록·개별 페이지 4개를 원격에서 재조회하여 변경 기대값과 완전 일치 확인. 기존 본문·이벤트 사전 안내 유지, 공식 SNS 아이콘 포함.
- 실제 환경: main 커밋 2b62016b39abccfb8ff3c530d34b4617f6fd6623까지 저장. 공개 렌더링·모바일은 별도 확인 필요.
- 독립 대조: 공식 홈페이지의 로고·메뉴·언어·SNS 링크를 재사용, 각 퀴즈 페이지에서 홈 섹션으로 이동하도록 변경. 안내 영상 3개 프레임 육안 확인, ffprobe 720×1280 H264/AAC 12초 확인.
- 미확인: 서버 채점, 중복 제한, 누적·배지, 추첨, 경품 지급 법률·지역, 실제 동시 사용자 테스트. 정식 응모 및 당첨 약속 금지.


### Cloudflare development / 2026-12-08
- Automated: Node v24 syntax and 3 node:test tests pass using in-memory SQLite D1-style adapter: 24 question payload omits keys; register fail closed; wrong/duplicate/daily limit/auth/closed entry; draw 3 distinct and idempotent. Not actual D1 behavior.
- Actual environment: source and local practice only; Cloudflare account/endpoint not provisioned; no real participant data, no prize entries.
- Independent: hand-checked arithmetic examples; verified EN/KO choices each count 4; original illustrative content, no quotes. Current cards preserve existing official cover URLs and video thumbnail. 
- Not tested: D1 actual concurrency, Turnstile registration, full frontend browser UI, recovery, badge download/QR, data erasure, regional and tax rules, re-draw/claim and scheduled draws. No launch until resolved.

- 실제 환경 추가: 공개 /ko/quiz/ 및 /ko/quiz/001/ 헤더와 추천 카드 표시 확인. /quiz/ 영문 페이지에 24문제 옵션 확인, Q001 정답 선택 → 누적 1, 동일 정답 재선택 후 새로고침 → 누적 1 유지(연습 기록). Instagram 및 YouTube Buffer 상태 sent와 실제 공개 URL 확인, 플랫폼 영상 재생은 미시험. Cloudflare 로그인 화면 확인, 실제 Worker/D1 배포 미완료.


### 2026-12-08 실제 Cloudflare 배포 확인
- D1 콘솔: 6개 업무 테이블, 24문항, 정답 인덱스 합 42 및 이벤트 enabled=0 조회. Worker 활성 버전 및 DB 바인딩 확인. 공개 /questions에서 24문항 반환 및 정답 필드 제외 확인, /events에서 disabled 및 regions=[] 확인. Turnstile 생성, 암호화된 서버 secret 확인. 정적 편집기 오류 1건 수정 후 0건. GitHub 프런트 JavaScript 구문 검사 통과 후 연결 설정 저장.
- 미확인: GitHub Pages 신규 배포 반영/실제 Turnstile 등록 및 서버 채점, 동시성, 개인정보 삭제, QR, 추첨 및 경품 지급. 실제 회원 데이터 이전·경품 추첨 없음.

- UI 개선 검사: JavaScript 구문 통과, 복구키 256개 패턴 왕복 변환 및 기존 hex 호환 통과. 이전/다음 경계, 드롭다운 제거 소스 확인. 중복 #001 링크 카드는 목록 페이지에서 제거하고 개별 해설 URL 보존. 공개 페이지에서 기존 서버 연동은 확인; 새 UI 배포 및 실제 등록/파일 다운로드 검증은 별도.

- 공개 UI 재검증: 한국어 페이지 #001 → #002 → #001 이전/다음 실제 클릭 성공, 첫 문제 이전 비활성. 영어 페이지 순차 표시 및 이전/다음과 객관식 A-D 확인. 양쪽 중복 #001 카드 제거, 서버 검증 기록 표시 확인. 복구키 실제 파일 저장/복원 및 정식 참가 등록은 직접 시험하지 않음.

- 등록 순서 변경: JS 구문 검사 통과, 신규 등록 버튼 다음 별도 줄에 복원 버튼 배치, 두 언어 HTML은 JS 캐시 버전만 변경. 공개 페이지 초기 확인에서는 이전 배포가 표시되어 갱신 확인 필요. 실제 등록/복원 호출은 시험하지 않음.

- 공개 UI 재확인: Pages 배포 75 성공 후 한영 공개 페이지에서 ID 생성 → 복원 순서 확인. Cloudflare API/등록 데이터는 미변경. 이후 사용자 제보: Windows 복구파일 열기 잠금 오류 및 일일 3개 인정 이후 답안 노출. 별도 개선 설계 필요.

### 2026-12-08 누적 한도·오답 재시작·배지·복구파일
- 자동 시험: Node SQLite 메모리 D1 어댑터로 비로그인 문항 차단, 현재 문항 외 답안 거절, 오답 해설 비공개, 첫·두 번째 오답 재시작 및 세 번째 오답 잠금, 동일 정답 중복 방지, 만 9일 경과 가입 10일차 30개 실제 처리 및 이후 문항 잠금 검증. 프런트 JS 구문 확인. test/daily-banked.test.mjs 참조. D1 실제 batch 동시성 시험 아님.
- 실제 환경: D1 daily_quiz 추가 성공, Worker 활성 버전 376ddbde, 공개 health version 3 확인. 기존 24문항·참여자 자료 변경 없음. /questions 비로그인 차단 v2에서 확인, v3 재검증 예정. 한영 페이지 신규 UI 배포 진행 중.
- 독립 대조: KST 가입 날짜 포함 10일차 3×10=30, 기존 정답 차감, 동일 문항 3회 잠금, 규칙 문구와 코드 일치. 기존 7단계 배지 유지. 기존 다운로드 파일의 형식 호환 유지, 브라우저에서 파일 텍스트 읽기/유효 키 하나만 추출하도록 구현.
- 미확인: Windows 잠금 원인 및 실제 파일 복원, 실제 참가자 인증·정답 기록/재도전/배지 발급·동시성, 추가 신규 비공개 문항, 경품 관련 법률 및 운영 절차. 실제 경품 응모·추첨 미실행.

- 공개 최종 확인: v3 /questions 비인증 요청에서 invalid participant key 반환. 실제 한영 공개 페이지에서 10일차 30개 한도 누적, 3문제 단위 재도전, 동일 문항 3회 종료, 7단계 배지, 저장한 복구파일 불러오기 버튼 및 서버 검증 상태 확인. 기존 경품 응모 종료 표시 유지. 로그인 뒤 실제 파일 읽기/채점 데이터는 별도 확인 필요.

- ui6 자동 시험: JS 구문 통과, DOM 모의 테스트 0/3/10/20/365 누적에서 7종 배지와 획득 수, 3개→10개 목표(7개 필요), 365 달성 문구 확인. 서버/채점/키 형식 변경 없음. 실제 PNG 다운로드 및 기존 사용자 브라우저 저장 재실행은 미확인. 공개 페이지 확인 진행.

- ui6 공개 배포 96 성공, 실제 한영 페이지에서 7종 SVG 메달, 다음 목표 진행바, 미획득 상태, 복구키 자동저장 안내 및 복구파일 버튼 확인. 비로그인 화면 기준. 실계정 재시작 및 PNG 다운로드는 미확인.

- ui7: JS 구문 검사 및 모의 DOM 한영 순서/필수 ID 각각 1회 확인. 공개 학습 안내와 경품 응모 준비 중을 구분. 기존 Worker/DB/점수/배지 규칙 변경 없음. 공개 배포 확인 중.

- ui7 공개 배포 102 성공. 실제 한영 페이지에서 챌린지 → ID/복구 → 4개 규칙 → 퀴즈 → 학습기록/배지 순서와 학습 참여 가능/경품 준비 중 문구 확인. 비로그인 화면 기준. 실제 새 등록/채점 및 경품 응모 전환 미시험.

- ui8: JS 구문 검사 통과, 기존 일일 한도·오답·배지 기준 변경 없음. 0개 남음 → 다음 자정 3개, 2개 남음 → 즉시 2개, 잠금·2개 남음 → 다음 자정 5개, 문항 소진 → 추가 공개 안내로 코드 독립 대조. 비활성 이벤트 행 미표시. 실제 기존 참가자 계정/공개 배포 확인은 별도.

- ui9: JS 구문 검사, 7단계 기준 및 기존 SVG/학습 로직 불변 확인. 30개 배지 한영 명칭만 변경. 실제 기존 참가자 화면 미시험.

- 해외 경품 사전 안내: 한영 공지 문구 일치, 기존 규칙·날짜·응모 비활성 및 서버 불변 확인. PayPal 공식 정책 https://www.paypal.com/kr/legalhub/paypal/acceptableuse-full?locale.x=en_KR 및 FTC https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business 확인. 실제 지급/지역 법률 검증 미완료.

- ui10: JS 구문 검사 통과, 복사 버튼 및 기존 복원 방식 유지, 6개 HTML 메뉴 CSS 및 기존 메뉴 링크 보존 확인. 서버/데이터 무변경. 경품 실제 활성화/지급 허용 및 브라우저 실계정 미검증.

- 국내 지급 사전 안내: 교보 eBook 선물 우선/불가시 구매비 지원, 한영 일치. 교보 일반 선물 기능 확인, 지정 상품 선물·실결제 미확인. PayPal AUP 6항 및 FAQ help391: 유료 응모와 상금 관련 제한 명시, 무료 경품 송금에 개별 확답 없음. 한국 소득세법 21·84조 및 미국 FTC 무료 응모 원칙 확인. 실제 응모 비활성 유지.

- 2026-12-08: 소개 하단 로고 외곽 CSS 테두리만 제거(원본 보존), 국내 경품은 교보문고 전자책 선물 예정으로 간소화. PayPal 추가 문의는 사용자 지시에 따라 진행하지 않음. 기존 송금 제한 및 현지 규정 조건 유지. 실제 지정 도서 선물/송금 및 응모 활성화 미검증.

- 로고 후속 요청: 한영 홈, 퀴즈, 001 페이지 6곳 상단 심볼 확대, 홈 소개 심볼 바깥 테두리 제거 및 원래 테두리 크기에 가깝게 확대. 원본 이미지 데이터 변경 없음. 실제 화면 시각 검증 미완료.
