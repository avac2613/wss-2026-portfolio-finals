import type { TeamMember } from "@/types";
import LinkButton from "./LinkButton";
import styles from "./TeamCard.module.css";

// ----- 타입 -----

interface TeamCardProps {
  member: TeamMember;
  index: number;
}

// ----- 팀원 카드 -----

export default function TeamCard({ member, index }: TeamCardProps) {
  const hasName = member.name.trim() !== "";
  const hasRole = member.role.trim() !== "";
  const displayName = hasName ? member.name : `팀원 ${index + 1}`;
  const initial = hasName ? member.name.charAt(0) : String(index + 1);

  return (
    <article className={styles.card}>
      <div className={`${styles.avatar} ${hasName ? "" : styles.empty}`} aria-hidden="true">
        {initial}
      </div>

      <h3 className={`${styles.name} ${hasName ? "" : styles.placeholderText}`}>{displayName}</h3>
      <p className={`${styles.role} ${hasRole ? "" : styles.placeholderText}`}>
        {hasRole ? member.role : "역할 미정"}
      </p>

      <div className={styles.links}>
        <LinkButton href={member.githubUrl} label="GitHub" variant="secondary" size="sm" />
        <LinkButton href={member.vercelUrl} label="Vercel" variant="primary" size="sm" />
      </div>
    </article>
  );
}
