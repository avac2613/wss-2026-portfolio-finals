"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import type { NavItem } from "@/types";
import ThemeToggle from "./ThemeToggle";
import styles from "./Sidebar.module.css";

// ----- 메뉴 목록 -----

const navItems: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "수업 실습 프로젝트", href: "/projects" },
  {
    label: "실습 아카이브",
    href: "/practice",
    children: [
      { label: "아카이브 둘러보기", href: "/practice" },
      { label: "이번 학기 실습", href: "/practice/current" },
      { label: "지난 학기 실습", href: "/practice/previous" },
      { label: "OWASP 웹 보안", href: "/practice/owasp" },
      { label: "로그인 기능 비교", href: "/practice/compare" },
      { label: "포트폴리오 변천사", href: "/practice/history" },
      { label: "기술 스택", href: "/practice/stack" },
    ],
  },
  { label: "팀 소개", href: "/team" },
];

const navIcons: Record<string, ReactNode> = {
  "/": <HomeIcon />,
  "/projects": <ProjectIcon />,
  "/practice": <ArchiveIcon />,
  "/team": <TeamIcon />,
};

// ----- 접힘 상태 저장 -----

const STORAGE_KEY = "sidebar-collapsed";
const listeners = new Set<() => void>();
let memoryValue = false;

function subscribeCollapsed(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getCollapsed() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return memoryValue;
  }
}

function getServerCollapsed() {
  return false;
}

function saveCollapsed(value: boolean) {
  memoryValue = value;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {}
  listeners.forEach((listener) => listener());
}

// ----- 현재 페이지 확인 -----

function isExact(pathname: string, href: string) {
  return pathname === href;
}

function isWithin(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// ----- 사이드바 -----

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [toggled, setToggled] = useState<Record<string, { path: string; open: boolean }>>({});
  const collapsed = useSyncExternalStore(subscribeCollapsed, getCollapsed, getServerCollapsed);
  const compact = collapsed && !isOpen;

  const close = () => setIsOpen(false);

  const isGroupOpen = (href: string) => {
    const saved = toggled[href];
    if (saved && saved.path === pathname) return saved.open;
    return isWithin(pathname, href);
  };

  const toggleGroup = (href: string) => {
    setToggled((prev) => ({ ...prev, [href]: { path: pathname, open: !isGroupOpen(href) } }));
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className={styles.mobileBar}>
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsOpen(true)}
          aria-label="메뉴 열기"
          aria-expanded={isOpen}
          aria-controls="site-sidebar"
        >
          <MenuIcon />
        </button>
        <Link href="/" className={styles.mobileProfile} onClick={close}>
          <Image src={profile.image} alt="" width={34} height={34} className={styles.mobileAvatar} />
          <span className={styles.mobileName}>{profile.name}</span>
        </Link>
      </div>

      {isOpen && <div className={styles.backdrop} onClick={close} aria-hidden="true" />}

      <aside
        id="site-sidebar"
        className={`${styles.sidebar} ${isOpen ? styles.open : ""} ${compact ? styles.collapsed : ""}`}
      >
        {/* ----- 접기 / 닫기 ----- */}
        <div className={styles.topRow}>
          <button
            type="button"
            className={styles.collapseButton}
            onClick={() => saveCollapsed(!collapsed)}
            aria-label={compact ? "사이드바 펼치기" : "사이드바 접기"}
            aria-expanded={!compact}
            title={compact ? "사이드바 펼치기" : "사이드바 접기"}
          >
            <CollapseIcon collapsed={compact} />
          </button>
          <button type="button" className={styles.closeButton} onClick={close} aria-label="메뉴 닫기">
            <CloseIcon />
          </button>
        </div>

        {/* ----- 프로필 ----- */}
        <Link href="/" className={styles.profile} onClick={close} aria-label={compact ? `${profile.name} 홈` : undefined}>
          <Image
            src={profile.image}
            alt={compact ? "" : `${profile.name} 프로필 사진`}
            width={88}
            height={88}
            className={styles.avatar}
            priority
          />
          {!compact && (
            <>
              <span className={styles.name}>{profile.name}</span>
              <span className={styles.meta}>{profile.major}</span>
              <span className={styles.meta}>{profile.studentId}</span>
            </>
          )}
        </Link>

        {/* ----- 메뉴 ----- */}
        <nav className={styles.nav} aria-label="주요 메뉴">
          <ul className={styles.navList}>
            {navItems.map((item) => {
              const inSection = isWithin(pathname, item.href);
              const icon = <span className={styles.navIcon}>{navIcons[item.href]}</span>;

              if (!item.children || compact) {
                const active = compact ? inSection : isExact(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className={`${styles.navLink} ${active ? styles.active : ""}`}
                      aria-current={isExact(pathname, item.href) ? "page" : undefined}
                      aria-label={compact ? item.label : undefined}
                      title={compact ? item.label : undefined}
                    >
                      {icon}
                      {!compact && <span>{item.label}</span>}
                    </Link>
                  </li>
                );
              }

              const groupOpen = isGroupOpen(item.href);
              const groupId = `nav-group-${item.href.replace(/\//g, "")}`;

              return (
                <li key={item.href}>
                  <button
                    type="button"
                    className={`${styles.navLink} ${styles.groupButton} ${inSection ? styles.inSection : ""}`}
                    onClick={() => toggleGroup(item.href)}
                    aria-expanded={groupOpen}
                    aria-controls={groupId}
                  >
                    {icon}
                    <span className={styles.groupLabel}>{item.label}</span>
                    <ChevronIcon open={groupOpen} />
                  </button>

                  {groupOpen && (
                    <ul id={groupId} className={styles.subList}>
                      {item.children.map((child) => {
                        const active =
                          child.href === item.href ? isExact(pathname, child.href) : isWithin(pathname, child.href);

                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={close}
                              className={`${styles.subLink} ${active ? styles.subActive : ""}`}
                              aria-current={isExact(pathname, child.href) ? "page" : undefined}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ----- 외부 링크 / 테마 ----- */}
        <div className={styles.bottom}>
          <div className={styles.externalLinks}>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
              aria-label={compact ? "GitHub (새 창)" : undefined}
              title={compact ? "GitHub" : undefined}
            >
              <GithubIcon />
              {!compact && "GitHub"}
            </a>
            <a
              href={profile.links.blog}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.externalLink}
              aria-label={compact ? "블로그 (새 창)" : undefined}
              title={compact ? "블로그" : undefined}
            >
              <BlogIcon />
              {!compact && "블로그"}
            </a>
          </div>
          <ThemeToggle compact={compact} />
        </div>
      </aside>
    </>
  );
}

// ----- 아이콘 -----

function Svg({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function HomeIcon() {
  return (
    <Svg>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </Svg>
  );
}

function ProjectIcon() {
  return (
    <Svg>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M9 10l-2 2 2 2M15 10l2 2-2 2" />
      <path d="M8 21h8" />
    </Svg>
  );
}

function ArchiveIcon() {
  return (
    <Svg>
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9" />
      <path d="M10 13h4" />
    </Svg>
  );
}

function TeamIcon() {
  return (
    <Svg>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14.5a5 5 0 0 1 5 5" />
    </Svg>
  );
}

function CollapseIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <Svg>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16" />
      {collapsed ? <path d="M13 10l2 2-2 2" /> : <path d="M16 10l-2 2 2 2" />}
    </Svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <Svg size={22}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </Svg>
  );
}

function CloseIcon() {
  return (
    <Svg>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}

function BlogIcon() {
  return (
    <Svg size={16}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
    </Svg>
  );
}
