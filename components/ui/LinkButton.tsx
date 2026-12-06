import Link from "next/link";
import styles from "./LinkButton.module.css";

// ----- 타입 -----

interface LinkButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
}

// ----- 링크 버튼 -----

export default function LinkButton({ href, label, variant = "primary", size = "md" }: LinkButtonProps) {
  const className = `${styles.button} ${styles[variant]} ${styles[size]}`;

  if (!href) {
    return (
      <span className={`${className} ${styles.disabled}`} aria-disabled="true" title="아직 링크가 없습니다">
        {label}
      </span>
    );
  }

  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
        <ExternalIcon />
        <span className={styles.srOnly}>(새 창에서 열림)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

// ----- 아이콘 -----

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M20 4L10 14" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}
