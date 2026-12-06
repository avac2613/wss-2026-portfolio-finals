import type { StackItem } from "@/types";

export const stack: StackItem[] = [
  // ----- 프레임워크 -----
  {
    name: "Next.js",
    category: "프레임워크",
    description: "React 기반의 웹 프레임워크로, 폴더 구조만으로 페이지 주소를 만들고 서버와 화면 코드를 함께 작성할 수 있습니다.",
    usage: "app 폴더 아래에 페이지별 폴더를 만들어 라우팅을 구성하고, 공통 레이아웃으로 헤더를 모든 페이지에 적용했습니다.",
    codePath: "app",
  },
  {
    name: "React",
    category: "프레임워크",
    description: "화면을 컴포넌트 단위로 나누어 만들고, 상태가 바뀌면 화면을 자동으로 다시 그려 주는 UI 라이브러리입니다.",
    usage: "헤더, 버튼 같은 화면 요소를 컴포넌트로 분리하고, 좋아요 버튼의 숫자를 상태(state)로 관리했습니다.",
    codePath: "components",
  },

  // ----- 언어 -----
  {
    name: "TypeScript",
    category: "언어",
    description: "JavaScript에 타입을 더한 언어로, 코드를 실행하기 전에 잘못된 값의 사용을 미리 찾아낼 수 있습니다.",
    usage: "게시글과 사용자 데이터의 형식을 타입으로 정의해 페이지와 서버 코드에서 일관되게 사용했습니다.",
    codePath: "tsconfig.json",
  },

  // ----- 데이터베이스 -----
  {
    name: "MongoDB",
    category: "데이터베이스",
    description: "데이터를 JSON과 비슷한 문서 형태로 저장하는 NoSQL 데이터베이스입니다.",
    usage: "회원 정보와 게시글을 저장하고, 글 작성과 수정 시 데이터를 추가하고 업데이트했습니다.",
    codePath: "models",
  },

  // ----- 인증 -----
  {
    name: "Auth.js",
    category: "인증",
    description: "Next.js에서 로그인, 로그아웃, 세션 관리를 처리해 주는 인증 라이브러리입니다.",
    usage: "회원가입과 로그인 기능을 구현하고, 로그인한 사용자만 글을 작성하거나 수정할 수 있도록 제한했습니다.",
    codePath: "auth.ts",
  },

  // ----- 스타일 -----
  {
    name: "CSS",
    category: "스타일",
    description: "웹 페이지의 색상, 글꼴, 배치 등 화면의 모양을 꾸미는 스타일 언어입니다.",
    usage: "상단 헤더를 화면에 고정하고, 게시판 목록과 입력 폼의 레이아웃과 디자인을 구성했습니다.",
    codePath: "app/globals.css",
  },
];
