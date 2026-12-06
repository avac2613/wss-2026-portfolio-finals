import type { Metadata } from "next";
import { team } from "@/data/team";
import { mainProject, midtermTeamProject } from "@/data/projects";
import LinkButton from "@/components/ui/LinkButton";
import TeamCard from "@/components/ui/TeamCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "팀 소개",
};

// ----- 팀 소개 -----

export default function TeamPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>팀 소개</h1>
        <p className={styles.intro}>
          {mainProject.course} 수업에서 함께한 팀원들입니다. 각 팀원의 GitHub와 개인 페이지로 이동할 수 있습니다.
        </p>
      </header>

      <section className={styles.project} aria-labelledby="team-project-heading">
        <div className={styles.projectText}>
          <p className={styles.projectPeriod}>{midtermTeamProject.period}</p>
          <h2 id="team-project-heading" className={styles.projectTitle}>
            {midtermTeamProject.title}
          </h2>
          <p className={styles.projectDesc}>
            {midtermTeamProject.summary || "중간고사 기간에 팀원들과 함께 만든 프로젝트입니다."}
          </p>
          {midtermTeamProject.role && <p className={styles.projectRole}>맡은 역할: {midtermTeamProject.role}</p>}
        </div>
        <div className={styles.projectLinks}>
          <LinkButton href={midtermTeamProject.siteUrl} label="사이트 보기" />
          <LinkButton href={midtermTeamProject.githubUrl} label="GitHub" variant="secondary" />
        </div>
      </section>

      <h2 className={styles.membersTitle}>팀원</h2>
      <ul className={styles.grid}>
        {team.map((member, index) => (
          <li key={index}>
            <TeamCard member={member} index={index} />
          </li>
        ))}
      </ul>
    </div>
  );
}
