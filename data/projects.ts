import type { Project, TeamProject } from '@/types'

// ----- 프로젝트 목록 -----

export const projects: Project[] = [
  {
    id: 'notice-board',
    title: '공지사항 게시판 · 쇼핑몰',
    course: '웹서버보안프로그래밍',
    semester: '2026-2',
    summary:
      '공지사항 게시판으로 시작해 쇼핑몰로 확장하고, 직접 공격하고 고치며 완성한 Next.js 프로젝트',
    description:
      '학기 내내 기능을 하나씩 더해 간 프로젝트입니다. ' +
      '중간고사 전에는 Auth.js 회원 인증과 MongoDB 기반의 공지사항 작성·수정을 구현했고, ' +
      '중간고사 후에는 관리자 권한, 장바구니, 주문 기능을 더해 쇼핑몰로 확장했습니다. ' +
      '학기 마지막에는 이 코드에 XSS, 시크릿 노출, NoSQL Injection, IDOR 취약점을 직접 재현하고 고쳤으며, 로그인 시도 제한과 보안 헤더를 적용했습니다.',
    tech: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Auth.js', 'CSS'],
    demoUrl: 'https://my-app-final-pink.vercel.app',
    githubUrl: 'https://github.com/avac2613/my-app-final',
    thumbnail: '/images/current/main.png',
  },
]

export const mainProject = projects[0]

// ----- 중간고사 팀 프로젝트 -----

export const midtermTeamProject: TeamProject = {
  title: '중간고사 팀 프로젝트',
  period: '2026-2 중간고사',
  summary: '',
  role: '',
  siteUrl: 'https://wss-2026-midterms.vercel.app/mypage',
  githubUrl: 'https://github.com/avac2613/WSS-2026-midterms',
}

// ----- 링크 생성 -----

export function getDemoUrl(path: string): string {
  if (!path) return ''
  return `${mainProject.demoUrl}${path}`
}

export function getCodeUrl(path: string): string {
  if (!path) return ''
  return `${mainProject.githubUrl}/blob/main/${path}`
}
