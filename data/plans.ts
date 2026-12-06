import type { Plan } from "@/types";

export const plans: Plan[] = [
  {
    date: "2027.01",
    title: "웹 보안 기초 학습 · 교육 사이트 구현",
    description:
      "XSS와 SQL Injection의 공격 원리와 방어 방법을 학습하고, 이를 직접 시연해 볼 수 있는 인터랙티브 교육 사이트를 만들 계획입니다.",
  },
  {
    date: "2027.02",
    title: "네트워크 프로토콜 · Wireshark 패킷 분석",
    description:
      "TCP/IP의 동작 원리를 학습하고 Wireshark로 실제 패킷을 분석하며, 네트워크 통신에서 발생할 수 있는 보안 위협을 이해할 계획입니다.",
  },
  {
    date: "2027.03",
    title: "리눅스 기초 · 로그 분석 자동화",
    description:
      "리눅스 명령어와 쉘 스크립트를 익히고, 시스템 로그에서 로그인 실패나 권한 상승 같은 이상 징후를 자동으로 찾아내는 스크립트를 만들 계획입니다.",
  },
  {
    date: "2027.04",
    title: "Python 보안 실습 · 패스워드 검사기",
    description:
      "Python으로 비밀번호의 강도를 평가하는 검사기를 만들고, 정규식과 엔트로피 계산을 활용해 안전한 비밀번호 기준을 적용할 계획입니다.",
  },
];
