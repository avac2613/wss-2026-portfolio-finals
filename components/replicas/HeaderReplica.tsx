"use client";

import { useState } from "react";
import styles from "./replicas.module.css";

// ----- 메뉴 -----

const menus = ["홈", "공지사항", "소개"] as const;
type Menu = (typeof menus)[number];

const pageText: Record<Menu, string> = {
  홈: "게시판 메인 화면입니다.",
  공지사항: "등록된 공지사항 목록이 표시됩니다.",
  소개: "게시판 프로젝트 소개 화면입니다.",
};

// ----- 헤더 복제품 -----

export default function HeaderReplica() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeMenu, setActiveMenu] = useState<Menu>("홈");

  return (
    <div className={styles.browser}>
      <div className={styles.browserBar} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className={styles.viewport} tabIndex={0} aria-label="스크롤해 볼 수 있는 예시 화면">
        {/* ----- 고정 헤더 ----- */}
        <header className={styles.mockHeader}>
          <span className={styles.logo}>공지사항 게시판</span>

          <nav className={styles.mockNav} aria-label="예시 메뉴">
            {menus.map((menu) => (
              <button
                key={menu}
                type="button"
                className={`${styles.mockMenu} ${activeMenu === menu ? styles.mockMenuActive : ""}`}
                onClick={() => setActiveMenu(menu)}
                aria-pressed={activeMenu === menu}
              >
                {menu}
              </button>
            ))}
          </nav>

          <div className={styles.authArea}>
            {isLoggedIn && <span className={styles.userName}>윤서님</span>}
            <button type="button" className={styles.authButton} onClick={() => setIsLoggedIn((prev) => !prev)}>
              {isLoggedIn ? "로그아웃" : "로그인"}
            </button>
          </div>
        </header>

        {/* ----- 예시 본문 ----- */}
        <div className={styles.mockBody}>
          <p className={styles.mockTitle}>{activeMenu}</p>
          <p className={styles.mockText}>{pageText[activeMenu]}</p>
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className={styles.mockLine} style={{ width: `${90 - (index % 3) * 15}%` }} />
          ))}
          <p className={styles.mockHint}>아래로 스크롤해도 헤더는 위에 그대로 남아 있습니다.</p>
        </div>
      </div>
    </div>
  );
}
