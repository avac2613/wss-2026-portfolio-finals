import styles from "./TechBadge.module.css";

// ----- 배지 하나 -----

interface TechBadgeProps {
  name: string;
  tone?: "accent" | "point";
}

export default function TechBadge({ name, tone = "accent" }: TechBadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{name}</span>;
}

// ----- 배지 목록 -----

interface TechListProps {
  items: string[];
  tone?: "accent" | "point";
  label?: string;
}

export function TechList({ items, tone = "accent", label = "사용 기술" }: TechListProps) {
  return (
    <ul className={styles.list} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <TechBadge name={item} tone={tone} />
        </li>
      ))}
    </ul>
  );
}
