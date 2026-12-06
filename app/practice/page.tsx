import type { Metadata } from "next";
import Link from "next/link";
import { currentFeatures } from "@/data/currentFeatures";
import { previousWorks } from "@/data/previousWorks";
import { history } from "@/data/history";
import { stack } from "@/data/stack";
import { TechList } from "@/components/ui/TechBadge";
import shared from "./practice.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "실습 아카이브",
};

// ----- 학기별 안내 -----

const semesters = [
  {
    href: "/practice/current",
    period: "2026-2",
    title: "이번 학기 실습",
    description:
      "Next.js와 MongoDB로 공지사항 게시판을 만들고, 중간고사 이후에는 쇼핑몰로 확장해 직접 공격하고 고치는 보안 실습까지 진행했습니다.",
    items: currentFeatures.map((feature) => feature.title),
    tech: ["Next.js", "React", "TypeScript", "MongoDB", "Auth.js", "OWASP"],
    tone: "accent",
  },
  {
    href: "/practice/previous",
    period: "2026-1",
    title: "지난 학기 실습",
    description: "HTML, CSS, JavaScript로 웹의 기본 구조를 익히고 팀 프로젝트 Web-Pedia를 완성했습니다.",
    items: previousWorks.map((work) => work.title),
    tech: ["HTML", "CSS", "JavaScript"],
    tone: "point",
  },
] as const;

// ----- 더 둘러보기 -----

const extras = [
  {
    href: "/practice/owasp",
    title: "OWASP 웹 보안",
    description: "직접 재현하고 고친 다섯 가지 취약점과 OWASP Top 10:2025",
  },
  {
    href: "/practice/compare",
    title: "로그인 기능 비교",
    description: "브라우저에서만 검사하던 로그인과 서버에서 인증하는 로그인의 차이",
  },
  {
    href: "/practice/history",
    title: "포트폴리오 변천사",
    description: `HTML 홈페이지부터 지금의 Next.js 포트폴리오까지 ${history.length}세대의 변화`,
  },
  {
    href: "/practice/stack",
    title: "기술 스택",
    description: `실습에 사용한 ${stack.length}가지 기술과 각각을 어디에 썼는지`,
  },
];

// ----- 실습 아카이브 -----

export default function PracticePage() {
  return (
    <div className={shared.page}>
      <header className={shared.header}>
        <h1 className={shared.title}>실습 아카이브</h1>
        <p className={shared.intro}>
          두 학기 동안 수업에서 실습한 기능과 작품을 모았습니다. 학기별로 둘러보거나, 기능 비교와 포트폴리오의
          변화를 함께 살펴볼 수 있습니다.
        </p>
      </header>

      {/* ----- 학기별 ----- */}
      <section className={shared.section} aria-labelledby="semester-heading">
        <h2 id="semester-heading" className={shared.sectionTitle}>
          학기별 실습
        </h2>
        <ul className={styles.semesters}>
          {semesters.map((semester) => (
            <li key={semester.href}>
              <Link
                href={semester.href}
                className={`${styles.semester} ${semester.tone === "accent" ? styles.accent : styles.point}`}
              >
                <span className={styles.period}>{semester.period}</span>
                <span className={styles.semesterTitle}>{semester.title}</span>
                <span className={styles.semesterDesc}>{semester.description}</span>
                <span className={styles.count}>작품 {semester.items.length}점</span>
                <ul className={styles.itemList}>
                  {semester.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <TechList items={[...semester.tech]} tone={semester.tone} />
                <span className={styles.enter}>둘러보기</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ----- 더 둘러보기 ----- */}
      <section className={shared.section} aria-labelledby="extra-heading">
        <h2 id="extra-heading" className={shared.sectionTitle}>
          더 둘러보기
        </h2>
        <ul className={styles.extras}>
          {extras.map((extra) => (
            <li key={extra.href}>
              <Link href={extra.href} className={styles.extra}>
                <span className={styles.extraTitle}>{extra.title}</span>
                <span className={styles.extraDesc}>{extra.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
