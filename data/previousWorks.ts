import type { PreviousWork } from "@/types";

const ORIGINAL_PORTFOLIO = "https://finals-own.vercel.app/portfolio.html";

export const previousWorks: PreviousWork[] = [
  // ----- 개인 실습 -----
  {
    id: "timetable",
    number: "01",
    title: "그리드로 시간표 만들기",
    summary: "CSS Grid로 행과 열을 나누고, 여러 교시에 걸친 수업은 칸을 합쳐 시간표 레이아웃을 만들었습니다.",
    tech: ["HTML", "CSS Grid"],
    isTeamWork: false,
    hasRestoration: true,
    links: [{ label: "원본 보기", href: ORIGINAL_PORTFOLIO }],
  },
  {
    id: "cafe-menu",
    number: "02",
    title: "카페 메뉴판 만들기",
    summary: "커피, 차, 우유 메뉴를 분류해 HTML로 구조를 잡고 CSS로 메뉴판 디자인을 꾸몄습니다.",
    tech: ["HTML", "CSS"],
    isTeamWork: false,
    hasRestoration: true,
    links: [{ label: "원본 보기", href: ORIGINAL_PORTFOLIO }],
  },
  {
    id: "login-validation",
    number: "03",
    title: "JS로 로그인 기능 만들기",
    summary: "아이디는 6자 이상인지, 비밀번호는 입력되었는지 JavaScript로 검사하고 배송 정보 입력 폼을 함께 구성했습니다.",
    tech: ["HTML", "JavaScript"],
    isTeamWork: false,
    hasRestoration: true,
    links: [{ label: "원본 보기", href: ORIGINAL_PORTFOLIO }],
  },
  {
    id: "input-form",
    number: "04·05",
    title: "입력 폼 & 볼륨 기능 만들기",
    summary: "색상, 날짜, 이메일, 파일 등 다양한 input type을 활용하고 range 슬라이더로 볼륨 조절 기능을 구현했습니다.",
    tech: ["HTML", "JavaScript"],
    isTeamWork: false,
    hasRestoration: true,
    links: [{ label: "원본 보기", href: ORIGINAL_PORTFOLIO }],
  },

  // ----- 팀 프로젝트 -----
  {
    id: "web-pedia",
    number: "TEAM",
    title: "Web-Pedia",
    summary:
      "웹 표준 문법부터 OWASP Top 10, 해킹 원리, 시큐어 코딩까지 정리한 웹 백과사전입니다. " +
      "중간고사에서는 해킹 원리 조사와 코드 작성을, 기말고사에서는 JS 문법 조사와 해킹 기법 퀴즈 제작을 맡았습니다. " +
      "기말 버전에는 퀴즈, 오답노트, 즐겨찾기, 로그인 기능이 추가되었습니다.",
    tech: ["HTML", "CSS", "JavaScript"],
    isTeamWork: true,
    hasRestoration: false,
    image: "/images/previous/web-pedia.png",
    links: [
      { label: "중간고사 버전", href: "https://midterm2-phi.vercel.app/" },
      { label: "기말고사 버전", href: "https://finals-team.vercel.app/" },
    ],
  },
];

// ----- 분류 -----

export const individualWorks = previousWorks.filter((work) => !work.isTeamWork);
export const teamWorks = previousWorks.filter((work) => work.isTeamWork);
