"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import styles from "./ThemeToggle.module.css";

// ----- 마운트 확인 -----

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function useMounted() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

// ----- 토글 버튼 -----

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return <div className={`${styles.placeholder} ${compact ? styles.compact : ""}`} aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";
  const nextLabel = isDark ? "라이트 모드" : "다크 모드";

  return (
    <button
      type="button"
      className={`${styles.toggle} ${compact ? styles.compact : ""}`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`${nextLabel}로 전환`}
      title={compact ? `${nextLabel}로 전환` : undefined}
    >
      <span className={isDark ? styles.sun : styles.moon} aria-hidden="true">
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
      {!compact && <span>{nextLabel}</span>}
    </button>
  );
}

// ----- 아이콘 -----

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
