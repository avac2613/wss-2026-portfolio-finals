import type { HistoryItem } from '@/types'

export const history: HistoryItem[] = [
  // ----- 1세대 -----
  {
    generation: 1,
    title: '첫 개인 홈페이지',
    period: '2026-1 중간고사',
    tech: ['HTML', 'CSS'],
    description:
      '처음으로 만든 개인 홈페이지입니다. 홈, 프로필, 연락처, 블로그 페이지로 구성하고 Web-Pedia 팀원 정보를 함께 실었습니다.',
    url: 'https://midterm-portfolio-chi.vercel.app/',
    image: '/images/history/gen1.png',
    isCurrent: false,
  },

  // ----- 2세대 -----
  {
    generation: 2,
    title: '기말 포트폴리오',
    period: '2026-1 기말고사',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      '1세대 홈페이지를 발전시켜 다크모드를 추가하고, 한 학기 동안 만든 실습 작품과 팀 프로젝트를 포트폴리오 페이지에 모았습니다.',
    url: 'https://finals-own.vercel.app/',
    image: '/images/history/gen2.png',
    isCurrent: false,
  },

  // ----- 3세대 -----
  {
    generation: 3,
    title: '중간고사 포트폴리오',
    period: '2026-2 중간고사',
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    description:
      'Next.js로 처음부터 다시 만든 포트폴리오입니다. 페이지와 데이터를 파일별로 나누고, 사이드바와 다크모드, 두 학기 실습 아카이브를 갖췄습니다.',
    url: 'https://wss-2026-portfolio.vercel.app/',
    image: '/images/history/gen3.png',
    isCurrent: false,
  },

  // ----- 4세대 -----
  {
    generation: 4,
    title: '기말고사 포트폴리오',
    period: '2026-2 기말고사',
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    description:
      '중간고사 포트폴리오에 중간고사 이후 실습과 OWASP 보안 실습을 더했습니다. 테마를 노란색으로 바꾸고, 접을 수 있는 사이드바와 작은 화면용 프로필을 넣어 다듬었습니다.',
    url: 'https://wss-2026-portfolio-finals.vercel.app/',
    isCurrent: true,
  },
]
