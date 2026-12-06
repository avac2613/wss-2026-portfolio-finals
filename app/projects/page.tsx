import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { mainProject } from "@/data/projects";
import { currentFeatures } from "@/data/currentFeatures";
import LinkButton from "@/components/ui/LinkButton";
import { TechList } from "@/components/ui/TechBadge";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "수업 실습 프로젝트",
};

// ----- 수업 실습 프로젝트 -----

export default function ProjectsPage() {
  const project = mainProject;

  return (
    <div className={styles.page}>
      {/* ----- 머리말 ----- */}
      <header className={styles.header}>
        <p className={styles.course}>
          {project.course}
          <span className={styles.semester}>{project.semester}</span>
        </p>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.summary}>{project.summary}</p>
        <div className={styles.actions}>
          <LinkButton href={project.demoUrl} label="사이트 방문하기" />
          <LinkButton href={project.githubUrl} label="GitHub 저장소" variant="secondary" />
        </div>
      </header>

      {/* ----- 대표 화면 ----- */}
      <div className={styles.frame}>
        {project.thumbnail ? (
          <div className={styles.imageWrap}>
            <Image
              src={project.thumbnail}
              alt={`${project.title} 메인 화면`}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 900px"
              className={styles.image}
            />
          </div>
        ) : (
          <div className={styles.placeholder}>스크린샷 준비 중</div>
        )}
      </div>

      {/* ----- 소개 ----- */}
      <section className={styles.section} aria-labelledby="about-heading">
        <h2 id="about-heading" className={styles.sectionTitle}>
          프로젝트 소개
        </h2>
        <p className={styles.description}>{project.description}</p>
        <TechList items={project.tech} />
      </section>

      {/* ----- 구현한 기능 ----- */}
      <section className={styles.section} aria-labelledby="features-heading">
        <h2 id="features-heading" className={styles.sectionTitle}>
          구현한 기능
        </h2>
        <ul className={styles.features}>
          {currentFeatures.map((feature) => (
            <li key={feature.slug}>
              <Link href={`/practice/current/${feature.slug}`} className={styles.feature}>
                <span className={styles.featureNumber}>No. {String(feature.number).padStart(2, "0")}</span>
                <span className={styles.featureTitle}>{feature.title}</span>
                <span className={styles.featureSummary}>{feature.summary}</span>
                <span className={styles.more}>자세히 보기</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
