import type { CheckRow, OwaspCategory, Vulnerability } from "@/types";

// ----- 직접 공격하고 고친 취약점 -----

export const vulnerabilities: Vulnerability[] = [
  {
    id: "xss",
    name: "저장형 XSS",
    owasp: "A05 Injection",
    week: "12주차 재현 · 13주차 수정",
    attack:
      "공지 내용에 <script>alert(1)</script>를 저장했더니, 그 글을 여는 모든 사용자의 브라우저에서 스크립트가 실행되었습니다.",
    cause:
      "줄바꿈을 <br>로 보여주려고 dangerouslySetInnerHTML을 썼고, 이 때문에 React의 자동 이스케이프가 꺼졌습니다.",
    fix: "위험한 API를 아예 없애고, CSS whitespace-pre-wrap으로 줄바꿈만 처리했습니다. 이제 스크립트는 글자 그대로 보입니다.",
    file: "app/notices/[id]/page.tsx",
  },
  {
    id: "secret",
    name: "시크릿 노출",
    owasp: "A02 · A04",
    week: "12주차 재현 · 13주차 수정",
    attack:
      "로그인 없이 /api/debug/env에 접속하자 DB 접속 주소와 AUTH_SECRET이 그대로 응답되었습니다.",
    cause:
      "환경변수가 없을 때 쓰는 기본값을 코드에 하드코딩했고, 급하게 만든 디버그 라우트를 지우지 않았습니다. 서명 키가 알려지면 누구나 관리자 세션을 위조할 수 있습니다.",
    fix: "값이 없으면 서버가 즉시 멈추도록(fail fast) 바꾸고, 디버그 라우트는 파일째 삭제했습니다.",
    file: "auth.ts",
  },
  {
    id: "nosql",
    name: "NoSQL Injection",
    owasp: "A05 Injection",
    week: "13주차",
    attack:
      "검색어를 그대로 $regex에 넣으면 .* 같은 특수문자로 모든 상품이 노출되거나, 객체를 보내 쿼리 연산자를 끼워 넣을 수 있습니다.",
    cause: "사용자 입력을 타입 검사와 이스케이프 없이 MongoDB 쿼리에 사용하는 방식입니다.",
    fix: "검색어가 문자열인지 먼저 확인하고, escapeRegExp로 특수문자를 글자로 바꾼 뒤 검색하도록 처음부터 안전하게 만들었습니다.",
    file: "lib/products.ts",
  },
  {
    id: "idor",
    name: "IDOR",
    owasp: "A01 Broken Access Control",
    week: "11주차 도입 · 13주차 재현",
    attack:
      "주문 상세의 소유권 검사 세 줄을 주석 처리하자, 다른 계정으로 로그인해 주문 번호만 바꿔도 남의 주문이 보였습니다.",
    cause: "로그인했는지(인증)만 확인하고, 이 주문이 그 사람 것인지(인가)는 확인하지 않은 상태입니다.",
    fix: "주인 또는 관리자가 아니면 404를 응답하도록 원상복구하고, 커밋 전에 git diff로 복구를 다시 확인했습니다.",
    file: "app/orders/[id]/page.tsx",
  },
  {
    id: "rate-limit",
    name: "로그인 시도 제한 부재",
    owasp: "A07 Authentication Failures",
    week: "14주차",
    attack: "같은 이메일로 비밀번호를 수백 번 틀려도 서버가 매번 DB 조회와 비밀번호 비교를 수행했습니다.",
    cause: "로그인 시도 횟수에 아무 제한이 없어 무차별 대입과 크리덴셜 스터핑에 열려 있었습니다.",
    fix: "이메일별로 1분에 5번까지만 허용하고, 제한 검사를 DB 조회보다 앞에 두었습니다. 보안 헤더 4종도 함께 적용했습니다.",
    file: "lib/rateLimit.ts",
  },
];

// ----- OWASP Top 10:2025 -----

export const owaspTop10: OwaspCategory[] = [
  { code: "A01", name: "Broken Access Control", nameKo: "접근 통제 실패", related: "9주차 관리자 권한 · 11·13주차 IDOR" },
  { code: "A02", name: "Security Misconfiguration", nameKo: "보안 설정 오류", related: "12주차 디버그 엔드포인트 · 14주차 보안 헤더" },
  { code: "A03", name: "Software Supply Chain Failures", nameKo: "소프트웨어 공급망 실패", isNew: true, related: "npm 의존성 관리" },
  { code: "A04", name: "Cryptographic Failures", nameKo: "암호화 실패", related: "7주차 bcrypt · 12주차 서명 키 노출" },
  { code: "A05", name: "Injection", nameKo: "인젝션", related: "12·13주차 XSS · NoSQL Injection" },
  { code: "A06", name: "Insecure Design", nameKo: "안전하지 않은 설계", related: "10주차 가격을 쿠키에 담지 않는 설계" },
  { code: "A07", name: "Authentication Failures", nameKo: "인증 실패", related: "7주차 로그인 · 14주차 시도 제한" },
  { code: "A08", name: "Software or Data Integrity Failures", nameKo: "소프트웨어·데이터 무결성 실패", related: "Server Action 인자 검증" },
  { code: "A09", name: "Security Logging & Alerting Failures", nameKo: "보안 로깅·경보 실패", related: "침해 탐지 지연 사례" },
  { code: "A10", name: "Mishandling of Exceptional Conditions", nameKo: "예외 상황 처리 미흡", isNew: true, related: "11주차 동시 주문과 재고 · 13주차 fail fast" },
];

// ----- 내 코드 점검 지도 -----

export const checkMap: CheckRow[] = [
  { feature: "4·5주차 Server Action", done: "form action 패턴, 서버 저장", next: "인자 런타임 검증, export 정리", category: "A08 · A05" },
  { feature: "6주차 MongoDB 연결", done: ".env.local, error.tsx", next: "DB 계정 최소 권한", category: "A02 · A04" },
  { feature: "7·9주차 세션 · 권한", done: "bcrypt, 이중 권한 확인", next: "세션 속 role 반영 지연 대응", category: "A07 · A01" },
  { feature: "10주차 쿠키 장바구니", done: "가격 미저장, 재고 재검증", next: "쿠키 구조 검증, 실패 시 안전 처리", category: "A08 · A10" },
  { feature: "11주차 주문 · 재고", done: "$inc 원자적 감소, 소유권 404", next: "조건부 감소로 음수 재고 차단", category: "A10 · A06" },
  { feature: "13주차 상품 검색", done: "정규식 이스케이프", next: "검색어 타입 · 길이 제한", category: "A05 · A10" },
  { feature: "14주차 시도 제한", done: "로그인 전 차단", next: "서버리스용 공유 저장소", category: "A07" },
  { feature: "전체 · 배포", done: "Vercel 자동 배포", next: "보안 패치 절차, 시크릿 교체 계획", category: "A03 · A08" },
];

// ----- 배운 원칙 -----

export const principles = [
  {
    title: "이 값을 어디까지 믿을 수 있는가",
    body: "다섯 취약점 모두 폼 입력, URL, 쿠키, 요청 횟수처럼 클라이언트가 보낸 값을 서버가 그대로 믿었을 때 생겼습니다. 소유권, 재고, 가격은 매번 서버가 다시 확인해야 합니다.",
  },
  {
    title: "필요 없던 위험부터 없애기",
    body: "XSS의 원인이었던 dangerouslySetInnerHTML은 CSS 한 줄이면 필요 없었습니다. 위험한 API를 쓰기 전에 대안이 없는지 먼저 묻는 습관이 도구보다 효과적이었습니다.",
  },
  {
    title: "조용한 기본값보다 시끄러운 실패",
    body: "설정이 빠졌을 때 기본값으로 조용히 동작하면 사고가 난 뒤에야 알게 됩니다. 즉시 멈추면 개발 중에 바로 발견할 수 있습니다.",
  },
  {
    title: "인증과 인가는 다른 질문",
    body: "로그인했는지와 이 리소스가 그 사람 것인지는 따로 확인해야 합니다. 이 학기 보안 실습에서 가장 여러 번 다시 만난 원칙입니다.",
  },
];
