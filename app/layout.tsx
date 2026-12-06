import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import ThemeProvider from "@/components/layout/ThemeProvider";
import Sidebar from "@/components/layout/Sidebar";
import { profile } from "@/data/profile";
import "./globals.css";
import styles from "./layout.module.css";

// ----- 글꼴 -----

const notoSans = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

const notoSerif = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-serif",
  display: "swap",
});

// ----- 페이지 정보 -----

export const metadata: Metadata = {
  title: {
    default: `${profile.name} 포트폴리오`,
    template: `%s | ${profile.name} 포트폴리오`,
  },
  description: `${profile.major} ${profile.name}의 웹서버보안프로그래밍 실습 포트폴리오`,
};

// ----- 공통 레이아웃 -----

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className={`${notoSans.variable} ${notoSerif.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className={styles.shell}>
            <Sidebar />
            <main className={styles.main}>
              <div className={styles.content}>{children}</div>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
