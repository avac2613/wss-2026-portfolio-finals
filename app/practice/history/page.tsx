import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { history } from "@/data/history";
import LinkButton from "@/components/ui/LinkButton";
import { TechList } from "@/components/ui/TechBadge";
import shared from "../practice.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "포트폴리오 변천사",
};

// ----- 포트폴리오 변천사 -----

export default function HistoryPage() {
  return (
    <div className={shared.page}>
      <header className={shared.header}>
        <Link href="/practice" className={shared.back}>
          실습 아카이브
        </Link>
        <h1 className={shared.title}>포트폴리오 변천사</h1>
        <p className={shared.intro}>
          지금 보고 있는 포트폴리오는 {history.length}번째 버전입니다. HTML로 만든 첫 홈페이지부터 Next.js로 다시 만든
          지금까지, 배운 기술에 따라 포트폴리오가 어떻게 달라졌는지 정리했습니다.
        </p>
      </header>

      <ol className={styles.timeline}>
        {history.map((item) => (
          <li key={item.generation} className={`${styles.item} ${item.isCurrent ? styles.current : ""}`}>
            <div className={styles.marker} aria-hidden="true">
              {item.generation}
            </div>

            <article className={styles.card}>
              {/* ----- 화면 ----- */}
              <div className={styles.frame}>
                {item.isCurrent ? (
                  <div className={styles.here}>
                    <span className={styles.hereTitle}>지금 보고 있는 페이지입니다</span>
                    <span className={styles.hereDesc}>
                      사이드바와 이 화면 전체가 {item.generation}세대 포트폴리오예요.
                    </span>
                  </div>
                ) : item.image ? (
                  <div className={styles.imageWrap}>
                    <Image
                      src={item.image}
                      alt={`${item.title} 메인 화면`}
                      fill
                      sizes="(max-width: 900px) 100vw, 360px"
                      className={styles.image}
                    />
                  </div>
                ) : (
                  <div className={styles.placeholder}>스크린샷 준비 중</div>
                )}
              </div>

              {/* ----- 설명 ----- */}
              <div className={styles.body}>
                <div className={styles.metaRow}>
                  <span className={styles.generation}>{item.generation}세대</span>
                  <span className={styles.period}>{item.period}</span>
                </div>
                <h2 className={styles.title}>{item.title}</h2>
                <p className={styles.description}>{item.description}</p>
                <TechList items={item.tech} tone={item.isCurrent ? "accent" : "point"} />
                {item.url && (
                  <div className={styles.actions}>
                    <LinkButton href={item.url} label="원본 방문하기" variant="secondary" size="sm" />
                  </div>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
