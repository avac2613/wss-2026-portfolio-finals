import type { Metadata } from "next";
import Link from "next/link";
import type { CurrentFeature } from "@/types";
import { afterMidterm, beforeMidterm } from "@/data/currentFeatures";
import { getDemoUrl, mainProject, midtermTeamProject } from "@/data/projects";
import ExhibitCard from "@/components/ui/ExhibitCard";
import LinkButton from "@/components/ui/LinkButton";
import shared from "../practice.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "이번 학기 실습",
};

// ----- 기능 카드 목록 -----

function FeatureGrid({ features }: { features: CurrentFeature[] }) {
  return (
    <div className={shared.grid}>
      {features.map((feature) => (
        <ExhibitCard
          key={feature.slug}
          number={feature.number}
          title={feature.title}
          summary={feature.summary}
          tech={feature.tech}
          image={feature.image}
          period={feature.period}
          href={`/practice/current/${feature.slug}`}
          actions={
            <>
              <LinkButton href={`/practice/current/${feature.slug}`} label="자세히 보기" size="sm" />
              <LinkButton href={getDemoUrl(feature.demoPath)} label="실습 사이트" variant="secondary" size="sm" />
            </>
          }
        />
      ))}
    </div>
  );
}

// ----- 이번 학기 실습 -----

export default function CurrentPracticePage() {
  const team = midtermTeamProject;

  return (
    <div className={shared.page}>
      <header className={shared.header}>
        <Link href="/practice" className={shared.back}>
          실습 아카이브
        </Link>
        <h1 className={shared.title}>이번 학기 실습</h1>
        <p className={shared.intro}>
          {mainProject.course} 수업에서 구현한 기능들입니다. 중간고사 전에는 공지사항 게시판을, 중간고사 후에는
          쇼핑몰과 보안 기능을 만들었습니다. 카드를 누르면 기능별 동작 흐름과 실제 화면을 볼 수 있습니다.
        </p>
      </header>

      <aside className={styles.callout}>
        <div className={styles.calloutText}>
          <p className={styles.calloutTitle}>모든 기능은 하나의 프로젝트 안에 있습니다</p>
          <p className={styles.calloutDesc}>
            게시판으로 시작한 프로젝트를 학기 내내 확장했습니다. 실습 사이트에서 직접 사용해 볼 수 있습니다.
          </p>
        </div>
        <div className={styles.calloutActions}>
          <LinkButton href="/projects" label="프로젝트 소개" variant="secondary" size="sm" />
          <LinkButton href={mainProject.demoUrl} label="사이트 방문" size="sm" />
        </div>
      </aside>

      {/* ----- 중간고사 이전 ----- */}
      <section className={shared.section} aria-labelledby="before-heading">
        <div className={styles.phaseHead}>
          <span className={styles.phaseLabel}>중간고사 이전</span>
          <h2 id="before-heading" className={styles.phaseTitle}>
            공지사항 게시판
          </h2>
          <p className={styles.phaseDesc}>회원 인증과 글 작성·수정 등 게시판의 기본 기능을 만들었습니다.</p>
        </div>
        <FeatureGrid features={beforeMidterm} />
      </section>

      {/* ----- 중간고사 경계 ----- */}
      <div className={styles.divider} role="separator" aria-label="중간고사">
        <span className={styles.dividerLabel}>중간고사</span>
      </div>

      <aside className={styles.teamCallout} aria-labelledby="team-project-heading">
        <div className={styles.calloutText}>
          <p id="team-project-heading" className={styles.calloutTitle}>
            {team.title}
            <span className={styles.teamPeriod}>{team.period}</span>
          </p>
          <p className={styles.calloutDesc}>
            {team.summary || "중간고사 기간에 팀원들과 함께 만든 프로젝트입니다."}
            {team.role && ` 맡은 역할: ${team.role}`}
          </p>
        </div>
        <div className={styles.calloutActions}>
          <LinkButton href={team.githubUrl} label="GitHub" variant="secondary" size="sm" />
          <LinkButton href={team.siteUrl} label="사이트 보기" size="sm" />
        </div>
      </aside>

      {/* ----- 중간고사 이후 ----- */}
      <section className={shared.section} aria-labelledby="after-heading">
        <div className={styles.phaseHead}>
          <span className={`${styles.phaseLabel} ${styles.phaseLabelAfter}`}>중간고사 이후</span>
          <h2 id="after-heading" className={styles.phaseTitle}>
            쇼핑몰과 보안
          </h2>
          <p className={styles.phaseDesc}>
            관리자 권한, 장바구니, 주문 기능으로 쇼핑몰을 완성하고 로그인 시도 제한을 더했습니다. 직접 공격하고 고친
            취약점은{" "}
            <Link href="/practice/owasp" className={styles.inlineLink}>
              OWASP 웹 보안
            </Link>{" "}
            페이지에 정리했습니다.
          </p>
        </div>
        <FeatureGrid features={afterMidterm} />
      </section>
    </div>
  );
}
