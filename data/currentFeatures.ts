import type { CurrentFeature } from "@/types";

export const currentFeatures: CurrentFeature[] = [
  // ----- 회원가입 / 로그인 / 로그아웃 -----
  {
    slug: "auth",
    phase: "before-midterm",
    number: 1,
    title: "회원가입 · 로그인 · 로그아웃",
    period: "7주차",
    summary:
      "Auth.js로 사용자 인증을 구현했습니다. 로그인 상태에 따라 헤더의 버튼이 바뀌고, 로그인한 사용자만 글을 쓸 수 있습니다.",
    tech: ["Auth.js", "Next.js", "MongoDB"],
    flow: [
      "사용자가 회원가입 폼에 정보를 입력합니다.",
      "서버가 입력값을 확인한 뒤 MongoDB에 사용자 정보를 저장합니다.",
      "로그인하면 Auth.js가 세션을 만들어 로그인 상태를 유지합니다.",
      "로그아웃하면 세션이 삭제되고 헤더가 로그인 전 상태로 돌아갑니다.",
    ],
    image: "/images/current/auth.png",
    demoPath: "/api/auth/signin",
    codePath: "auth.ts",
    hasReplica: false,
  },

  // ----- 새 글 올리기 -----
  {
    slug: "post-write",
    phase: "before-midterm",
    number: 2,
    title: "새 글 올리기",
    summary: "제목과 내용을 입력해 공지사항을 등록합니다. 작성한 글은 MongoDB에 저장되어 목록에 바로 나타납니다.",
    tech: ["Next.js", "React", "MongoDB"],
    flow: [
      "로그인한 사용자가 글쓰기 페이지에서 제목과 내용을 입력합니다.",
      "작성 버튼을 누르면 입력값이 서버로 전송됩니다.",
      "서버가 작성자 정보와 함께 게시글을 MongoDB에 저장합니다.",
      "저장이 끝나면 공지사항 목록으로 이동해 새 글을 보여줍니다.",
    ],
    image: "/images/current/post-write.png",
    demoPath: "/notices",
    codePath: "",
    hasReplica: false,
  },

  // ----- 글 수정하기 -----
  {
    slug: "post-edit",
    phase: "before-midterm",
    number: 3,
    title: "글 수정하기",
    summary: "이미 올린 글의 제목과 내용을 고칩니다. 기존 내용이 입력칸에 채워진 상태로 수정 화면이 열립니다.",
    tech: ["Next.js", "React", "MongoDB"],
    flow: [
      "글 상세 화면에서 수정 버튼을 누릅니다.",
      "서버가 MongoDB에서 기존 글을 불러와 입력칸에 채워 보여줍니다.",
      "내용을 고친 뒤 저장하면 해당 글이 MongoDB에서 업데이트됩니다.",
      "수정된 내용이 상세 화면에 반영됩니다.",
    ],
    image: "/images/current/post-edit.png",
    demoPath: "/notices",
    codePath: "",
    hasReplica: false,
  },

  // ----- 좋아요 버튼 -----
  {
    slug: "like",
    phase: "before-midterm",
    number: 4,
    title: "좋아요 버튼",
    summary: "누를 때마다 숫자가 1씩 올라가는 버튼입니다. 상태 관리로 화면의 숫자를 즉시 바꿉니다.",
    tech: ["React", "TypeScript"],
    flow: [
      "버튼을 누르면 클릭 이벤트가 발생합니다.",
      "React의 상태(state) 값이 1 증가합니다.",
      "상태가 바뀌면 React가 버튼의 숫자를 다시 그립니다.",
    ],
    image: "/images/current/like.png",
    demoPath: "/",
    codePath: "",
    hasReplica: true,
  },

  // ----- 상단 헤더 레이아웃 -----
  {
    slug: "header",
    phase: "before-midterm",
    number: 5,
    title: "상단 헤더 레이아웃",
    summary: "모든 페이지 상단에 항상 고정되어 있는 헤더입니다. 메뉴와 로그인·로그아웃 버튼이 들어 있습니다.",
    tech: ["Next.js", "React", "CSS"],
    flow: [
      "공통 레이아웃 파일에 헤더를 한 번만 넣습니다.",
      "Next.js가 모든 페이지를 이 레이아웃 안에 그려서 헤더가 항상 보입니다.",
      "CSS로 헤더를 화면 상단에 고정해 스크롤해도 사라지지 않게 합니다.",
      "로그인 상태를 확인해 로그인 또는 로그아웃 버튼을 보여줍니다.",
    ],
    image: "/images/current/header.png",
    demoPath: "/",
    codePath: "app/layout.tsx",
    hasReplica: true,
  },

  // ----- 공지 삭제 · 관리자 권한 -----
  {
    slug: "delete",
    phase: "after-midterm",
    number: 6,
    title: "공지 삭제 · 관리자 권한",
    period: "9주차",
    summary:
      "글쓴이 본인과 관리자만 공지를 삭제할 수 있습니다. 화면에서 버튼을 숨기는 것에 그치지 않고, 서버에서 한 번 더 권한을 확인합니다.",
    tech: ["Auth.js", "Next.js", "MongoDB"],
    flow: [
      "로그인한 사용자가 공지 상세 화면에서 삭제 버튼을 누릅니다.",
      "서버가 세션을 확인하고, 공지의 작성자 id와 로그인한 사용자 id를 비교합니다.",
      "작성자가 아니더라도 역할(role)이 admin이면 삭제를 허용합니다.",
      "둘 다 아니면 삭제를 거부합니다. 페이지 접근 제어와 서버 액션 검사를 겹쳐 두어 한쪽이 뚫려도 막히도록 했습니다.",
    ],
    image: "/images/current/delete.png",
    demoPath: "/notices",
    codePath: "lib/actions.ts",
    hasReplica: false,
  },

  // ----- 장바구니 -----
  {
    slug: "cart",
    phase: "after-midterm",
    number: 7,
    title: "장바구니",
    period: "10주차",
    summary:
      "로그인하지 않아도 쿠키에 상품을 담을 수 있는 장바구니입니다. 쿠키에는 상품 id와 수량만 저장하고, 가격은 항상 서버가 DB에서 다시 가져옵니다.",
    tech: ["Next.js", "MongoDB", "TypeScript"],
    flow: [
      "상품 상세에서 담기 버튼을 누르면 상품 id와 수량이 httpOnly 쿠키에 저장됩니다.",
      "장바구니 화면을 열면 서버가 쿠키의 상품 id로 DB를 다시 조회합니다.",
      "가격은 쿠키가 아닌 DB 값을 쓰고, 수량은 현재 재고를 넘지 않도록 맞춥니다.",
      "헤더의 장바구니 배지에 담긴 상품 수가 표시됩니다.",
    ],
    image: "/images/current/cart.png",
    demoPath: "/cart",
    codePath: "lib/cart.ts",
    hasReplica: false,
  },

  // ----- 결제 · 주문 생성 -----
  {
    slug: "checkout",
    phase: "after-midterm",
    number: 8,
    title: "결제 · 주문 생성",
    period: "11주차",
    summary:
      "결제하기를 누르면 주문이 만들어지고 재고가 줄어듭니다. 실제 결제 대행사 대신 인증, 재검증, 소유권이라는 보안의 뼈대에 집중했습니다.",
    tech: ["Next.js", "MongoDB", "Auth.js"],
    flow: [
      "로그인하지 않았다면 로그인 페이지로 보냅니다.",
      "장바구니를 DB 기준으로 다시 검증해 가격과 수량을 확정합니다.",
      "주문을 만들 때 상품 이름과 가격을 복사해 두어, 나중에 가격이 바뀌어도 과거 주문은 그대로 남습니다.",
      "재고는 $inc로 DB가 직접 줄여서, 두 사람이 동시에 주문해도 숫자가 꼬이지 않습니다.",
      "장바구니를 비우고 방금 만든 주문 상세 화면으로 이동합니다.",
    ],
    image: "/images/current/checkout.png",
    demoPath: "/cart",
    codePath: "lib/actions.ts",
    hasReplica: false,
  },

  // ----- 주문 내역 · 상세 -----
  {
    slug: "orders",
    phase: "after-midterm",
    number: 9,
    title: "주문 내역 · 상세",
    period: "11주차",
    summary:
      "본인 주문만 조회할 수 있습니다. 남의 주문 주소로 접근하면 '권한 없음(403)'이 아니라 '없음(404)'으로 응답해 주문이 존재하는지조차 알려주지 않습니다.",
    tech: ["Next.js", "Auth.js", "MongoDB"],
    flow: [
      "주문 내역은 처음부터 로그인한 사용자의 id로만 걸러서 조회합니다.",
      "주문 상세에서는 주문의 주인 id와 로그인한 사용자 id를 비교합니다.",
      "본인도 관리자도 아니면 404 화면을 보여줍니다.",
      "403과 404를 구분하지 않아서, 공격자가 주문 번호를 바꿔 가며 어떤 주문이 실제로 있는지 알아낼 수 없습니다.",
    ],
    image: "/images/current/orders.png",
    demoPath: "/orders",
    codePath: "app/orders/[id]/page.tsx",
    hasReplica: false,
  },

  // ----- 로그인 시도 제한 -----
  {
    slug: "rate-limit",
    phase: "after-midterm",
    number: 10,
    title: "로그인 시도 제한",
    period: "14주차",
    summary:
      "같은 이메일로 1분에 5번까지만 로그인을 시도할 수 있습니다. 6번째부터는 DB를 조회하기 전에 바로 막아 서버 자원도 보호합니다.",
    tech: ["Next.js", "TypeScript", "Auth.js"],
    flow: [
      "로그인 요청이 오면 이메일별로 최근 1분 동안의 시도 횟수를 확인합니다.",
      "5번 이하면 횟수를 하나 늘리고 평소처럼 로그인을 진행합니다.",
      "이미 5번을 넘었다면 비밀번호 확인 없이 즉시 차단하고 남은 대기 시간을 알려줍니다.",
      "1분이 지나면 기록이 초기화되어 다시 시도할 수 있습니다.",
    ],
    image: "/images/current/rate-limit.png",
    demoPath: "/login",
    codePath: "lib/rateLimit.ts",
    hasReplica: true,
  },
];

// ----- 학기 구분 -----

export const beforeMidterm = currentFeatures.filter((feature) => feature.phase === "before-midterm");
export const afterMidterm = currentFeatures.filter((feature) => feature.phase === "after-midterm");

// ----- 검색 -----

export function getFeatureBySlug(slug: string): CurrentFeature | undefined {
  return currentFeatures.find((feature) => feature.slug === slug);
}
