import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { CurrentFeature } from "@/types";
import { currentFeatures } from "@/data/currentFeatures";
import { getCodeUrl, getDemoUrl } from "@/data/projects";
import LinkButton from "./LinkButton";
import { TechList } from "./TechBadge";
import styles from "./DetailSection.module.css";

// ----- 타입 -----

interface DetailSectionProps {
  feature: CurrentFeature;
  children?: ReactNode;
}

// ----- 기능 상세 -----

export default function DetailSection({ feature, children }: DetailSectionProps) {
  const index = currentFeatures.findIndex((item) => item.slug === feature.slug);
  const prev = index > 0 ? currentFeatures[index - 1] : undefined;
  const next = index < currentFeatures.length - 1 ? currentFeatures[index + 1] : undefined;

  return (
    <article className={styles.detail}>
      {/* ----- 머리말 ----- */}
      <header className={styles.header}>
        <Link href="/practice/current" className={styles.back}>
          이번 학기 실습 목록
        </Link>
        <div className={styles.metaRow}>
          <span className={styles.number}>No. {String(feature.number).padStart(2, "0")}</span>
          {feature.period && <span className={styles.period}>{feature.period}</span>}
        </div>
        <h1 className={styles.title}>{feature.title}</h1>
        <p className={styles.summary}>{feature.summary}</p>
        <TechList items={feature.tech} />
      </header>

      {/* ----- 화면 ----- */}
      <section className={styles.section} aria-labelledby="screen-heading">
        <h2 id="screen-heading" className={styles.sectionTitle}>
          {children ? "직접 눌러보기" : "실행 화면"}
        </h2>
        <div className={styles.frame}>
          {children ? (
            <div className={styles.live}>{children}</div>
          ) : feature.image ? (
            <div className={styles.imageWrap}>
              <Image
                src={feature.image}
                alt={`${feature.title} 실행 화면`}
                fill
                sizes="(max-width: 900px) 100vw, 900px"
                className={styles.image}
              />
            </div>
          ) : (
            <div className={styles.placeholder}>스크린샷 준비 중</div>
          )}
        </div>
        {children && <p className={styles.note}>포트폴리오용 복제품이라 새로고침하면 처음 상태로 돌아갑니다.</p>}
      </section>

      {/* ----- 동작 흐름 ----- */}
      <section className={styles.section} aria-labelledby="flow-heading">
        <h2 id="flow-heading" className={styles.sectionTitle}>
          동작 흐름
        </h2>
        <ol className={styles.flow}>
          {feature.flow.map((step, stepIndex) => (
            <li key={step} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">
                {stepIndex + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ----- 링크 ----- */}
      <section className={styles.section} aria-labelledby="links-heading">
        <h2 id="links-heading" className={styles.sectionTitle}>
          실습 사이트에서 확인하기
        </h2>
        <div className={styles.links}>
          <LinkButton href={getDemoUrl(feature.demoPath)} label="실습 사이트에서 보기" />
          <LinkButton href={getCodeUrl(feature.codePath)} label="GitHub 코드 보기" variant="secondary" />
        </div>
      </section>

      {/* ----- 이전 / 다음 ----- */}
      <nav className={styles.pager} aria-label="다른 기능 보기">
        {prev ? (
          <Link href={`/practice/current/${prev.slug}`} className={styles.pagerLink}>
            <span className={styles.pagerLabel}>이전 기능</span>
            <span className={styles.pagerTitle}>{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/practice/current/${next.slug}`} className={`${styles.pagerLink} ${styles.pagerNext}`}>
            <span className={styles.pagerLabel}>다음 기능</span>
            <span className={styles.pagerTitle}>{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
