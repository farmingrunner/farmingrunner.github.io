# FarmingRunner 홈페이지 인수인계

- 저장소: farmingrunner/farmingrunner.github.io, main.
- 영문 index.html, 국문 ko/index.html. 도서 표지는 WebP로 HTML에 포함한다.
- 공식 로고, 기존 도서 표지, 기존 판매 링크, 영상 및 브랜드 정체성을 보존한다. 원문·해설·가상 대화를 구분한다.
- 현재 변경: 자본의 지배자들(1919) 한국어판, 표지, 도서 소개와 교보문고 링크를 양쪽에 추가했다.
- 신규 판매 링크: https://product.kyobobook.co.kr/detail/S000222136736
- 현재 상태: 공개 영문·국문 페이지의 새 도서 카드와 구매 링크 배포를 확인했다. 검증 내역은 verification.md 참고.

- GitHub Organization 앱 연결 완료. 배포 커밋: 59a76fe309e0a8e3ac369b9761cdbc5dab711140.

## GA4

- 측정 ID: G-HC6J9T7V6H. 영문·국문 페이지의 head에 태그가 각각 1회 설치되고 공개 배포되었다.
- Enhanced measurement가 활성화되어 외부 구매 링크 클릭은 click 이벤트의 link_url 기준으로 분석할 수 있다. 실제 GA4 보고서에서 수신 여부를 확인해야 한다.
- 광고 개인화 신호 비활성화. 방문 통계는 GA4 계정에서 확인한다.

## 2026-12-07 — 모바일 개선 영상
- 영문·국문 Lumi & Clara 섹션: 개선본 9편, YouTube 공개 3편은 내장 재생, 나머지 6편은 게시가 확인된 X 링크로 연결. YouTube 예약 완료 후 실제 공개 주소를 확인하여 교체 가능. 기존 Investment Classics 6편과 도서·GA4는 유지.
- 영상 고지: AI 가상 대화, 교육 목적, 투자 권유 아님, Moody’s 제휴·승인 없음. 기존 SNS 영상은 삭제하지 않는다.

## Community — SNS 우선 문의
- 영문·국문에 Community 섹션과 메뉴, 공식 YouTube/Instagram/X 링크를 추가. 초기 문의는 Instagram/X DM, 정식 협의 시 공식 이메일로 후속 연결. 공개 mailto 문의는 제거. 회원가입·RSS·뉴스레터·문의 양식 및 신규 데이터 수집 없음. 기존 GA4는 유지하며 별도 개인정보 검토 필요.

- 독자·제휴 문의 영역을 히어로 바로 다음으로 이동하고 상단 메뉴 및 첫 화면 CTA 추가. 하단 Community는 SNS 구독 중심으로 유지. 공개 이메일 없음.

- 2026-12-07: 상단 문의 제목·메뉴·CTA를 Stay Connected로 통일, 공식 이메일 후속 안내는 공개 문구에서 제거(내부 운영방침 유지). 하단 Community는 SNS 아이콘·구독/팔로우 링크 3개로 축소. 기존 개인정보 주의문구 유지.

- 2026-12-07: 상단 언어 선택 옆에 공식 SNS 아이콘 YouTube·Instagram·X 추가. 하단 버튼 유지. 기존 브랜드 색상과 링크, 개인정보·콘텐츠 고지 유지.


## 2026-12-08 투자 퀴즈
- 영문·국문 퀴즈 목록과 001 개별 페이지 4개에 공식 홈페이지 로고, 전체 메뉴, 언어 전환 및 SNS 아이콘을 적용. 홈 섹션 링크는 언어별 절대경로.
- 첫 이벤트: 12/31 KST 마감, 2027/1/1 발표 예정, 20개 신규 정답, 3명 추첨. 일반 퀴즈와 배지 전세계 개방, 경품 적격 지역만 별도. 현재 사전 안내이며 정식 응모 비활성.
- 서버 미구축. 무료 설계 후보 Cloudflare Workers+D1(추천), Supabase, Google Apps Script+Sheets. 대표님 설계 승인 전 구현하지 않음. 법률·지급 경로 및 데이터 처리 검토 필요.
- 사전 안내 영상 media/december-challenge-preview.mp4: 공식 로고, 자체 제작 영/한 문구, 투자교육 고지; 12초 세로형, 무음. 게시 결과는 별도 기록.


### Cloudflare implementation approved 2026-12-08
- GitHub Pages retains current URL; Worker+D1 Free chosen; no paid upgrade. Source at quiz-backend/, practice frontend /quiz/quiz.js, config /quiz/config.js (API unset). 24 bilingual original education questions (open book practice). Official records only server verified; practice mode cannot enter draws. D1 events disabled and region list empty pending legal/prize review. Cloudflare account, D1 binding, Turnstile public/secret, admin secret, actual deployment and real integration tests are still required. Never place secrets in public repo. Seed initially supplies 24 exercises; daily publishing pipeline, ongoing content verification and badge QR still pending. Lower book/video cards reuse actual approved homepage covers and thumbnail.

- 공개 배포 확인: 영문 퀴즈 24문제 목록 및 연습 기록, 한글 001 도서·영상 카드와 전체 상단 메뉴 확인. Instagram https://www.instagram.com/reel/Dgq90PxBMjE/ 및 YouTube https://www.youtube.com/watch?v=ccdmzbLNKLY 사전 안내 게시 성공 상태 및 공개 링크 확인. Cloudflare 대시보드는 로그인 필요 상태. 계정 인증 후 D1, Worker, Turnstile, 배포 검증 진행. 실제 추첨은 비활성 유지.


### 2026-12-08 Cloudflare 실제 배포
- D1 farmingrunner-quiz 생성, 6개 업무 테이블과 24개 이중언어 문항 등록 (정답 인덱스 합 42). Worker farmingrunner-quiz 배포 및 DB 바인딩 완료. 공개 API https://farmingrunner-quiz.farmingrunner.workers.dev . Turnstile 공식 github.io 호스트와 서버 암호화 secret 설정.
- quiz/config.js에 공개 sitekey와 API를 연결하고 명시적인 익명 ID 생성 버튼 추가. 경품 event enabled=0, regions=[]; ADMIN_SECRET 미설정. 법률 및 지급 경로 검토, 실제 등록 및 채점 통합 시험, 개인정보 고지/삭제, 배지 QR, 자동 추첨과 새 문제 자동화 남음. 공개 소스/연습 JSON에 정답이 있어 오픈북 교육 방식이며 부정 응모 완전 방지 불가.

- 2026-12-08 UI 개선: 참여 ID는 FR-앞8-뒤4 표시용으로 축약 (DB UUID 유지); 복구키 FR1- 접두어 + 43자리 base64url, 기존 64자리 hex 호환, 복사 및 비공개 파일 저장. QR은 외부 서비스 비밀 유출 방지 위해 미사용. 객관식 번호와 이전/다음 버튼, #001 중복 카드 삭제. 경품 비활성 유지.

- 등록 UI: 신규 방문자의 익명 학습 ID 생성 버튼을 복구키로 복원 버튼보다 위에 배치. 기존 인증·복구 로직 유지. 두 언어 JS 캐시 버전 ui3.

### 2026-12-08 일일 퀴즈·누적 한도 승인 반영
- 참여자별 개인 ID 생성일을 한국시간 1일차로 계산. 매일 한도 3개 적립, 사용하지 않은 한도 계속 이월 (10일차 30개, 사용량 차감). 공개 미정답 문항 수로 제한. 최대 3문제씩 순서대로 진행. 동일 문항 첫·두 번째 오답은 현재 3문제 묶음 첫 문제부터, 세 번째 오답은 해당 KST 날짜 종료. 이미 인정된 정답은 유지, 반복 정답 중복 적립 없음. 다음 자정에 오답 초기화. 사용자 규칙 고지 및 배지 10/20/30/50/100/200/365 안내·개별 다운로드, 복구파일 불러오기 추가 (기존 hex 및 FR1 호환), 앱 서버 장애 시 연습 폴백 비활성.
- D1 daily_quiz 테이블 추가 (기존 자료 미삭제), failures는 4진수 자리별 오답 횟수로 저장. Worker API v3, 운영 버전 376ddbde, UI quiz-ui5. 공개된 기존 24문항의 정답은 Git 이력에서 회수 불가; 앞으로 신규 문항은 D1 전용 관리. 30개 이상 달성에는 추가 문항 필요. 법률·경품 및 실참가자 복원/동시성 확인, 추가 콘텐츠 운영 남음. 응모 비활성 유지.

- 배지 UI ui6: 7종 독립 SVG 메달, 획득/다음 목표/미획득 구분, 목표 진행 바와 현재·필요 정답 수, 동일 메달 PNG 다운로드, 표시용 짧은 ID. 브라우저 localStorage 저장 성공 여부 안내, 저장 불가 시 복구키 백업 권고. 일시적 서버 오류는 신규 등록으로 오인시키지 않도록 처리. 기존 서버·참여 기록·키 형식 유지.

- ui7: 순서 챌린지 → 참여 ID/복구 → 간단 규칙 → 퀴즈 도전 → 나의 학습 기록. 12월 학습 챌린지 공개 시작 안내, 실제 경품 응모는 별도 확정 전 비활성 유지. 기존 Worker/DB/채점 변경 없음.

- ui8: 참여 안내 기술문구 삭제·복구키 보관 안내 축약, 다음 퀴즈 한도(즉시 사용 가능 또는 다음 KST 자정 적립 예상 한도), 50 큰나무/100 수확 이름, 비활성 이벤트 행 숨김. 양 언어 적용. Worker/DB/기록/배지 기준 및 실제 응모 상태 변경 없음.

- ui9: 30개 배지 도전자 → 별빛(The Star). 기존 별 모양, 모든 획득 기준, 기록 유지.

- 2026-12-08 경품 지급 계획: 해외 실구매비 PayPal 지원 방식 사전 안내 승인. PayPal 경품 승인 및 국가별 법률/세무·수령 가능성 확인 전 응모 비활성, 국내 지급 별도 확인. Amazon 직접 Kindle 선물 국가 제약 확인. 학습 전세계 개방.

- ui10: 복구키 신규 파일 저장 버튼 제거, 복사·기존 파일 복원 보존. 한영 홈/퀴즈/001 헤더 메뉴 버튼형 분리. 12월 학습 챌린지 진행 중, 송금 제한 국가 경품 제외 사전 안내. PayPal/현지 법률 및 실제 지급 미확정으로 경품 응모는 아직 비활성.

- 국내 지급 사전 안내: 교보 eBook 선물 우선/불가시 구매비 지원, 한영 일치. 교보 일반 선물 기능 확인, 지정 상품 선물·실결제 미확인. PayPal AUP 6항 및 FAQ help391: 유료 응모와 상금 관련 제한 명시, 무료 경품 송금에 개별 확답 없음. 한국 소득세법 21·84조 및 미국 FTC 무료 응모 원칙 확인. 실제 응모 비활성 유지.

- 2026-12-08: 소개 하단 로고 외곽 CSS 테두리만 제거(원본 보존), 국내 경품은 교보문고 전자책 선물 예정으로 간소화. PayPal 추가 문의는 사용자 지시에 따라 진행하지 않음. 기존 송금 제한 및 현지 규정 조건 유지. 실제 지정 도서 선물/송금 및 응모 활성화 미검증.

- 로고 후속 요청: 한영 홈, 퀴즈, 001 페이지 6곳 상단 심볼 확대, 홈 소개 심볼 바깥 테두리 제거 및 원래 테두리 크기에 가깝게 확대. 원본 이미지 데이터 변경 없음. 실제 화면 시각 검증 미완료.

- 당첨 안내: 한영 공지에 홈페이지 참여 ID 당첨 발표 및 확인된 당첨자에 한해 공식 채널로 별도 경품 수령 안내 추가. 익명 ID 모델 유지, 개인정보 공개 금지. 실제 추첨·본인 확인 및 지급은 아직 미시험.

- 2026-12-08 당첨 공지 한영: 홈페이지 및 공식 Instagram/YouTube/X, 당첨자 공식 이메일 farmingrunner@gmail.com으로 연락, 복구키 이메일 제출 금지. draw_audit 신규 테이블과 Worker 관리자 감사 조회/원본 명단·해시·난수 인덱스·당첨 3명 및 예비 3명 기록, 원자적 저장 및 공개 결과 ID 축약 구현. 운영 D1에 신규 테이블 추가 및 Worker 재배포 필요; ADMIN_SECRET 및 경품 응모 활성화 미완료. 수령 전용 인증코드/실제 지급 및 결과 UI, 공개 배포 확인 미완료. 기존 데이터 삭제 없음.

- 2026-12-08 사용자 수정 승인: SNS 발표는 홈페이지 확인 안내만(참여 ID 미공개). 홈페이지도 본인 인증된 참여 기록에서 개인 결과 확인, 당첨자에 한해 이메일/참여 ID 수령 안내. 수령 신청은 발표일 포함 15일(1/1 발표 시 1/15 23:59 KST), 공개 공지에서 복구키 언급 제거, 기존 복구 기능 유지. Worker /my-result 인증 및 public /results ID 제거, UI11 소스 반영. 관리자 추첨/감사 원본 유지. 실제 Cloudflare 재배포 및 수령 본인 확인 절차, 응모 활성화는 미완료.

- 2026-12-08 운영 배포: Cloudflare Worker 932f4dac Active/100% Ready, 기존 D1 바인딩 유지, draw_audit 생성 완료. D1 조회 참가자 2명·정답 3개·추첨 감사 0건. 공개 한글 퀴즈 최신 공지 확인. /events는 정상 응답, 2026-dec enabled=0, regions=[] 상태. 경품 국가 확정 및 관리자 비밀키 설정 승인 필요. 실추첨/지급 없음.

- 2026-12-08 관리자 보안: ADMIN_SECRET Cloudflare production Secret(Value encrypted) 생성 및 기존 TURNSTILE_SECRET·DB 유지 확인. 키 값은 GitHub 미저장. 추첨 실행 전 키 접근/보안 및 실제 지급·본인 확인 검증 필요. 한영 UI12 국가명 표시·성년/현지 적격성 확인 및 예정 응모 규정 추가. PayPal 공식 지원표 기반 90개 초기 후보는 법률 및 계정별 지급 가능성 미검증 때문에 운영 활성화 안전 검토에서 거절되어 D1에 적용하지 않음. /events enabled=0 regions=[] 재확인, 공개 공지는 경품 응모 준비 중으로 복원. 학습 정상 운영. 실추첨/지급 없음. 참고: https://developer.paypal.com/payouts/supported-features/ 및 https://www.paypal.com/kr/legalhub/paypal/acceptableuse-full?locale.x=en_KR .

- 2026-12-08 사용자 국가 범위 변경: 한국·미국·영국·캐나다·호주·뉴질랜드·아일랜드·싱가포르·홍콩 총 9개 국가/지역 후보(KR, US, GB, CA, AU, NZ, IE, SG, HK). 학습 전 세계 개방. 이전 90개 지역 후보 폐기. Amazon KDP 판매 지역/권리 및 PayPal 수령 지원 여부와 개별 경품 규정 검증 후에만 확정 활성화. 싱가포르 GRA 사업체 자격/클래스 라이선스 조건, 홍콩 HADLA 온라인 추첨형 판매촉진 경쟁 사전 라이선스 및 현금 교환 불가 조건 확인; 허용/지급 검증 전 응모 보류. https://kdp.amazon.com/en_US/help/topic/G200652410 ; https://www.gra.gov.sg/licenses-approvals/class-licences/faq-for-trade-promotion-games-of-chance-and-lotteries ; https://www.hadla.gov.hk/el/filemanager/common/docs/forms/TPC_Application_Forms_Guide_eng.pdf . 운영 이벤트 enabled=0 유지.

- 2026-12-08 국내 챌린지 운영 활성화: D1 2026-dec enabled=1 regions=[KR] 및 공개 /events 재조회 확인. 교보문고 지정 eBook E000013840395 정가 14,900원·선물하기 버튼 직접 확인, 실구매 미실행. 무료 참가 및 소액 경품 근거 사행행위규제법 제2조, 소득세법 제21·84조 검토(법률 의견서는 아님). 한영 공지 국내 한정, 해외 8지역 미활성. 기존 기록 보존. 실제 응모 20문항 달성·추첨·경품 지급은 아직 미검증.


- 2026-12-08 국내 챌린지 SNS 정식 경품 안내: X 게시 완료 https://x.com/2129572863531511808/status/2130236454257189217 ; YouTube 공개 쇼츠 완료 https://www.youtube.com/watch?v=ZvBmUVzxRiw ; Instagram 릴스 발행 요청 ID 6b17d16b15858faa63f9aa0e (최종 발송 상태 재확인 필요). 영상 media/december-challenge-launch-kr.mp4. 기존 9개국 후보 중 국내만 활성화된 현재 운영 상태를 안내했다.

- 2026-12-08 UI13: 한국어 데스크톱 헤더 75rem 이상에서 폭 확대 및 메뉴 한 줄 CSS, 신규 등록 복구키 저장 팝업 제거; 기존 브라우저 자동 저장·복사·복원 유지. X 영어 공지 https://twitter.com/farmingrunner/status/2130238957229088903 및 Instagram 정식 릴스 https://www.instagram.com/reel/DgrtlNlzBlZ/ 발송 확인. 해외 8지역 미활성, 홍콩 사전 허가 요구 및 싱가포르 조건 미충족 확인 필요. 기존 사전 안내 영상 공개 상태 유지.
