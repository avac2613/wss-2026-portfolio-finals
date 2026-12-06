import type { Profile } from '@/types'

export const profile: Profile = {
  name: '조윤서',
  nameEn: 'Yoonseo Cho',
  major: '정보보호학 전공',
  studentId: '925?????',

  tagline: '웹과 네트워크를 안전하게 만드는 법을 배우고 있습니다.',
  bio:
    '정보보호학을 전공하며 웹 보안과 네트워크 보안에 관심을 가지고 있습니다. ' +
    'Python과 Linux를 활용한 실습, Wireshark를 이용한 패킷 분석 경험이 있으며, ' +
    '앞으로 취약점 분석과 보안 대응 능력을 갖춘 사람으로 성장하는 것이 목표입니다.',

  image: '/images/profile.png',

  interests: [
    '웹 보안',
    '네트워크 보안',
    'Python',
    'Linux',
    'Wireshark',
    'KOICA NGO',
  ],

  links: {
    github: 'https://github.com/avac2613',
    blog: 'https://blog.naver.com/avac-ode2613',
  },
}
