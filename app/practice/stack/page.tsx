import type { Metadata } from "next";
import Link from "next/link";
import type { StackItem } from "@/types";
import { stack } from "@/data/stack";
import { getCodeUrl } from "@/data/projects";
import LinkButton from "@/components/ui/LinkButton";
import shared from "../practice.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "기술 스택",
};

// ----- 분류 순서 -----

const categories: StackItem["category"][] = ["프레임워크", "언어", "데이터베이스", "인증", "스타일"];

// ----- 기술 스택 -----

export default function StackPage() {
  return (
    <div className={shared.page}>
      <header className={shared.header}>
        <Link href="/practice" className={shared.back}>
          실습 아카이브
        </Link>
        <h1 className={shared.title}>기술 스택</h1>
        <p className={shared.intro}>
          이번 학기 공지사항 게시판 프로젝트에 사용한 기술입니다. 각 기술이 무엇인지와 함께 실습에서 어디에
          썼는지를 정리하고, 관련 코드로 바로 이동할 수 있게 했습니다.
        </p>
      </header>

      {categories.map((category) => {
        const items = stack.filter((item) => item.category === category);
        if (items.length === 0) return null;

        return (
          <section key={category} className={shared.section} aria-labelledby={`stack-${category}`}>
            <h2 id={`stack-${category}`} className={shared.sectionTitle}>
              {category}
            </h2>
            <div className={styles.list}>
              {items.map((item) => (
                <article key={item.name} className={styles.item}>
                  <h3 className={styles.name}>{item.name}</h3>
                  <dl className={styles.details}>
                    <div className={styles.detail}>
                      <dt>어떤 기술인가요</dt>
                      <dd>{item.description}</dd>
                    </div>
                    <div className={styles.detail}>
                      <dt>실습에서는</dt>
                      <dd>{item.usage}</dd>
                    </div>
                  </dl>
                  <div className={styles.actions}>
                    <LinkButton
                      href={getCodeUrl(item.codePath ?? "")}
                      label="관련 코드 보기"
                      variant="secondary"
                      size="sm"
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
