import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { mainProject } from "@/data/projects";
import { plans } from "@/data/plans";
import { TechList } from "@/components/ui/TechBadge";
import styles from "./page.module.css";

// ----- 바로가기 목록 -----

const shortcuts = [
  {
    title: "수업 실습 프로젝트",
    description: `${mainProject.course} 수업에서 만든 ${mainProject.title}`,
    href: "/projects",
    external: false,
    tone: "accent",
  },
  {
    title: "실습 아카이브",
    description: "두 학기 동안 실습한 기능과 작품 모아보기",
    href: "/practice",
    external: false,
    tone: "point",
  },
  {
    title: "OWASP 웹 보안",
    description: "직접 공격하고 고친 다섯 가지 취약점",
    href: "/practice/owasp",
    external: false,
    tone: "accent",
  },
  {
    title: "GitHub",
    description: "실습 코드와 프로젝트 저장소",
    href: profile.links.github,
    external: true,
    tone: "point",
  },
] as const;

// ----- 홈 -----

export default function HomePage() {
  return (
    <div className={styles.page}>
      {/* ----- 소개 ----- */}
      <section className={styles.hero} aria-labelledby="hero-name">
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={120}
          height={120}
          className={styles.heroAvatar}
          priority
        />

        <h1 id="hero-name" className={styles.name}>
          {profile.name}
          <span className={styles.nameEn}>{profile.nameEn}</span>
        </h1>

        <dl className={styles.info}>
          <div className={styles.infoItem}>
            <dt>전공</dt>
            <dd>{profile.major}</dd>
          </div>
          <div className={styles.infoItem}>
            <dt>학번</dt>
            <dd>{profile.studentId}</dd>
          </div>
        </dl>

        <p className={styles.tagline}>{profile.tagline}</p>
        <p className={styles.bio}>{profile.bio}</p>

        <TechList items={profile.interests} tone="point" label="관심 분야" />
      </section>

      {/* ----- 바로가기 ----- */}
      <section className={styles.section} aria-labelledby="shortcut-heading">
        <h2 id="shortcut-heading" className={styles.sectionTitle}>
          바로가기
        </h2>
        <ul className={styles.shortcuts}>
          {shortcuts.map((item) => {
            const className = `${styles.shortcut} ${item.tone === "accent" ? styles.accent : styles.point}`;
            const content = (
              <>
                <span className={styles.shortcutTitle}>{item.title}</span>
                <span className={styles.shortcutDesc}>{item.description}</span>
              </>
            );

            return (
              <li key={item.title}>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ----- 향후 계획 ----- */}
      <section className={styles.section} aria-labelledby="plan-heading">
        <h2 id="plan-heading" className={styles.sectionTitle}>
          향후 계획
        </h2>
        <ol className={styles.timeline}>
          {plans.map((plan) => (
            <li key={plan.date} className={styles.timelineItem}>
              <span className={styles.date}>{plan.date}</span>
              <div className={styles.planBody}>
                <h3 className={styles.planTitle}>{plan.title}</h3>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
