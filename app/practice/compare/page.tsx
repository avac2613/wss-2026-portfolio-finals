import type { Metadata } from "next";
import Link from "next/link";
import LinkButton from "@/components/ui/LinkButton";
import { TechList } from "@/components/ui/TechBadge";
import shared from "../practice.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "로그인 기능 비교",
};

// ----- 두 방식 -----

const versions = [
  {
    period: "2026-1",
    title: "입력값 검사",
    subtitle: "JavaScript로 만든 로그인",
    tech: ["HTML", "JavaScript"],
    tone: "point",
    steps: [
      "사용자가 아이디와 비밀번호를 입력합니다.",
      "브라우저의 JavaScript가 아이디 길이와 빈칸 여부를 검사합니다.",
      "형식이 맞으면 통과, 틀리면 경고 문구를 보여줍니다.",
    ],
    href: "/practice/previous",
    linkLabel: "지난 학기 실습에서 보기",
  },
  {
    period: "2026-2",
    title: "서버 인증",
    subtitle: "Auth.js로 만든 로그인",
    tech: ["Auth.js", "Next.js", "MongoDB"],
    tone: "accent",
    steps: [
      "사용자가 아이디와 비밀번호를 입력합니다.",
      "입력값이 서버로 전송되고, 서버가 MongoDB에 저장된 회원 정보와 대조합니다.",
      "일치하면 Auth.js가 세션을 만들어 로그인 상태를 유지합니다.",
    ],
    href: "/practice/current/auth",
    linkLabel: "이번 학기 실습에서 보기",
  },
] as const;

// ----- 비교 항목 -----

const rows = [
  { label: "검사하는 곳", before: "사용자의 브라우저", after: "서버" },
  { label: "확인하는 것", before: "입력 형식 (길이, 빈칸)", after: "실제 회원인지, 비밀번호가 맞는지" },
  { label: "회원 정보", before: "저장하지 않음", after: "MongoDB에 저장" },
  { label: "로그인 상태", before: "유지되지 않음", after: "세션으로 페이지를 옮겨도 유지" },
  { label: "우회 가능성", before: "개발자 도구로 코드를 바꾸면 우회 가능", after: "서버에서 검사하므로 브라우저 조작으로 우회 불가" },
  { label: "주된 역할", before: "사용자 편의 (빠른 안내)", after: "보안 (권한 확인)" },
];

// ----- 로그인 기능 비교 -----

export default function ComparePage() {
  return (
    <div className={shared.page}>
      <header className={shared.header}>
        <Link href="/practice" className={shared.back}>
          실습 아카이브
        </Link>
        <h1 className={shared.title}>로그인 기능 비교</h1>
        <p className={shared.intro}>
          두 학기 모두 로그인 기능을 만들었지만, 동작하는 방식은 완전히 다릅니다. 같은 로그인 화면이 브라우저에서만
          검사하는 것과 서버에서 인증하는 것이 어떻게 다른지 정리했습니다.
        </p>
      </header>

      {/* ----- 두 방식 나란히 ----- */}
      <section className={shared.section} aria-labelledby="versions-heading">
        <h2 id="versions-heading" className={shared.sectionTitle}>
          동작 방식
        </h2>
        <div className={styles.versions}>
          {versions.map((version) => (
            <article
              key={version.title}
              className={`${styles.version} ${version.tone === "accent" ? styles.accent : styles.point}`}
            >
              <span className={styles.period}>{version.period}</span>
              <h3 className={styles.versionTitle}>{version.title}</h3>
              <p className={styles.subtitle}>{version.subtitle}</p>
              <TechList items={[...version.tech]} tone={version.tone} />
              <ol className={styles.steps}>
                {version.steps.map((step, index) => (
                  <li key={step} className={styles.step}>
                    <span className={styles.stepNumber} aria-hidden="true">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className={styles.versionLink}>
                <LinkButton href={version.href} label={version.linkLabel} variant="secondary" size="sm" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ----- 비교표 ----- */}
      <section className={shared.section} aria-labelledby="table-heading">
        <h2 id="table-heading" className={shared.sectionTitle}>
          한눈에 비교
        </h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">항목</th>
                <th scope="col">입력값 검사 (2026-1)</th>
                <th scope="col">서버 인증 (2026-2)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.before}</td>
                  <td>{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ----- 정리 ----- */}
      <section className={shared.section} aria-labelledby="lesson-heading">
        <h2 id="lesson-heading" className={shared.sectionTitle}>
          배운 점
        </h2>
        <div className={styles.lesson}>
          <p>
            브라우저에서 실행되는 JavaScript는 사용자가 개발자 도구로 얼마든지 확인하고 바꿀 수 있습니다. 그래서
            입력값 검사는 잘못 입력했을 때 빠르게 알려주는 편의 기능일 뿐, 그 자체로는 보안 장치가 될 수 없습니다.
          </p>
          <p>
            실제로 누가 로그인할 수 있는지는 사용자가 건드릴 수 없는 서버에서 결정해야 합니다. 두 방식은 서로를
            대신하는 것이 아니라, 브라우저 검사로 사용성을 높이고 서버 인증으로 안전을 지키는 식으로 함께 쓰는
            것이 바람직하다는 점을 두 학기의 실습을 비교하며 배웠습니다.
          </p>
        </div>
      </section>
    </div>
  );
}
