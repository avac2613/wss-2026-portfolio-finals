import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { TechList } from "./TechBadge";
import styles from "./ExhibitCard.module.css";

// ----- 타입 -----

interface ExhibitCardProps {
  number: number | string;
  title: string;
  summary: string;
  tech: string[];
  image?: string;
  period?: string;
  href?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

// ----- 번호 표기 -----

function formatNumber(number: number | string) {
  if (typeof number === "number") return `No. ${String(number).padStart(2, "0")}`;
  if (/^\d/.test(number)) return `No. ${number}`;
  return number;
}

// ----- 작품 카드 -----

export default function ExhibitCard({
  number,
  title,
  summary,
  tech,
  image,
  period,
  href,
  actions,
  children,
}: ExhibitCardProps) {
  return (
    <article className={styles.card}>
      {/* ----- 액자 ----- */}
      <div className={styles.frame}>
        {children ? (
          <div className={styles.live}>{children}</div>
        ) : image ? (
          <div className={styles.imageWrap}>
            <Image
              src={image}
              alt={`${title} 화면`}
              fill
              sizes="(max-width: 900px) 100vw, 640px"
              className={styles.image}
            />
          </div>
        ) : (
          <div className={styles.placeholder}>스크린샷 준비 중</div>
        )}
      </div>

      {/* ----- 캡션 ----- */}
      <div className={styles.caption}>
        <div className={styles.metaRow}>
          <span className={styles.number}>{formatNumber(number)}</span>
          {period && <span className={styles.period}>{period}</span>}
        </div>

        <h3 className={styles.title}>
          {href ? (
            <Link href={href} className={styles.titleLink}>
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>

        <p className={styles.summary}>{summary}</p>

        <TechList items={tech} />

        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </article>
  );
}
