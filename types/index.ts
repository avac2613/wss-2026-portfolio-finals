// ----- 공통 -----

export interface ExternalLink {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// ----- 홈: 자기소개 -----

export interface Profile {
  name: string;
  nameEn: string;
  major: string;
  studentId: string;
  tagline: string;
  bio: string;
  image: string;
  interests: string[];
  links: {
    github: string;
    blog: string;
  };
}

// ----- 수업 실습 프로젝트 -----

export interface Project {
  id: string;
  title: string;
  course: string;
  semester: string;
  summary: string;
  description: string;
  tech: string[];
  demoUrl: string;
  githubUrl: string;
  thumbnail?: string;
}

// ----- 이번 학기 실습 기능 -----

export type Phase = "before-midterm" | "after-midterm";

export interface CurrentFeature {
  slug: string;
  number: number;
  phase: Phase;
  title: string;
  summary: string;
  period?: string;
  tech: string[];
  flow: string[];
  image?: string;
  demoPath: string;
  codePath: string;
  hasReplica: boolean;
}

// ----- 지난 학기 실습 -----

export interface PreviousWork {
  id: string;
  number: string;
  title: string;
  summary: string;
  tech: string[];
  isTeamWork: boolean;
  hasRestoration: boolean;
  image?: string;
  links: ExternalLink[];
}

// ----- 포트폴리오 변천사 -----

export interface HistoryItem {
  generation: number;
  title: string;
  period: string;
  tech: string[];
  description: string;
  url: string;
  image?: string;
  isCurrent: boolean;
}

// ----- 기술 스택 -----

export interface StackItem {
  name: string;
  category: "프레임워크" | "언어" | "데이터베이스" | "인증" | "스타일";
  description: string;
  usage: string;
  codePath?: string;
}

// ----- 향후 계획 -----

export interface Plan {
  date: string;
  title: string;
  description: string;
}

// ----- 보안 실습 -----

export interface Vulnerability {
  id: string;
  name: string;
  owasp: string;
  week: string;
  attack: string;
  cause: string;
  fix: string;
  file: string;
}

export interface OwaspCategory {
  code: string;
  name: string;
  nameKo: string;
  isNew?: boolean;
  related: string;
}

export interface CheckRow {
  feature: string;
  done: string;
  next: string;
  category: string;
}

// ----- 팀 프로젝트 -----

export interface TeamProject {
  title: string;
  period: string;
  summary: string;
  role: string;
  siteUrl: string;
  githubUrl: string;
}

// ----- 팀 소개 -----

export interface TeamMember {
  name: string;
  role: string;
  githubUrl: string;
  vercelUrl: string;
}
