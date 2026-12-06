import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { individualWorks, teamWorks } from "@/data/previousWorks";
import ExhibitCard from "@/components/ui/ExhibitCard";
import LinkButton from "@/components/ui/LinkButton";
import Timetable from "@/components/restorations/Timetable";
import CafeMenu from "@/components/restorations/CafeMenu";
import LoginValidation from "@/components/restorations/LoginValidation";
import InputForm from "@/components/restorations/InputForm";
import shared from "../practice.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "지난 학기 실습",
};

// ----- 복원본 연결 -----

const restorations: Record<string, ReactNode> = {
  timetable: <Timetable />,
  "cafe-menu": <CafeMenu />,
  "login-validation": <LoginValidation />,
  "input-form": <InputForm />,
};

// ----- 지난 학기 실습 -----

export default function PreviousPracticePage() {
  return (
    <div className={shared.page}>
      <header className={shared.header}>
        <Link href="/practice" className={shared.back}>
          실습 아카이브
        </Link>
        <h1 className={shared.title}>지난 학기 실습</h1>
        <p className={shared.intro}>
          웹프로그래밍 수업에서 HTML, CSS, JavaScript로 만든 작품들입니다. 개인 실습은 원본을 이 포트폴리오 안에
          그대로 다시 만들어 두어, 직접 입력하고 눌러 볼 수 있습니다.
        </p>
      </header>

      {/* ----- 개인 실습 ----- */}
      <section className={shared.section} aria-labelledby="individual-heading">
        <h2 id="individual-heading" className={shared.sectionTitle}>
          개인 실습
        </h2>
        <div className={shared.gridWide}>
          {individualWorks.map((work) => (
            <ExhibitCard
              key={work.id}
              number={work.number}
              title={work.title}
              summary={work.summary}
              tech={work.tech}
              image={work.image}
              actions={work.links.map((link) => (
                <LinkButton key={link.href} href={link.href} label={link.label} variant="secondary" size="sm" />
              ))}
            >
              {work.hasRestoration ? restorations[work.id] : undefined}
            </ExhibitCard>
          ))}
        </div>
      </section>

      {/* ----- 팀 프로젝트 ----- */}
      <section className={shared.section} aria-labelledby="team-heading">
        <h2 id="team-heading" className={shared.sectionTitle}>
          팀 프로젝트
        </h2>
        <div className={shared.gridWide}>
          {teamWorks.map((work) => (
            <ExhibitCard
              key={work.id}
              number={work.number}
              title={work.title}
              summary={work.summary}
              tech={work.tech}
              image={work.image}
              actions={work.links.map((link, index) => (
                <LinkButton
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  variant={index === 0 ? "secondary" : "primary"}
                  size="sm"
                />
              ))}
            />
          ))}
        </div>
      </section>

      {/* ----- 이어보기 ----- */}
      <aside className={styles.next}>
        <p className={styles.nextText}>이 작품들을 담았던 지난 포트폴리오도 볼 수 있습니다.</p>
        <LinkButton href="/practice/history" label="포트폴리오 변천사" variant="secondary" size="sm" />
      </aside>
    </div>
  );
}
