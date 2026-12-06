import type { Metadata } from "next";
import Link from "next/link";
import { checkMap, owaspTop10, principles, vulnerabilities } from "@/data/security";
import { getCodeUrl } from "@/data/projects";
import LinkButton from "@/components/ui/LinkButton";
import RegexEscapeReplica from "@/components/replicas/RegexEscapeReplica";
import shared from "../practice.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "OWASP 웹 보안",
};

// ----- OWASP 웹 보안 -----

export default function OwaspPage() {
  return (
    <div className={shared.page}>
      <header className={shared.header}>
        <Link href="/practice" className={shared.back}>
          실습 아카이브
        </Link>
        <h1 className={shared.title}>OWASP 웹 보안</h1>
        <p className={shared.intro}>
          학기 마지막 3주 동안 직접 만든 쇼핑몰에 취약점을 일부러 남겨 공격해 보고, 원인을 찾아 고쳤습니다. 그
          과정을 OWASP Top 10:2025와 연결해 정리했습니다.
        </p>
        <p className={styles.notice}>
          취약한 버전은 로컬 환경에서만 재현했고, 배포한 사이트에는 수정한 버전만 올렸습니다.
        </p>
      </header>

      {/* ----- 다섯 가지 취약점 ----- */}
      <section className={shared.section} aria-labelledby="vuln-heading">
        <h2 id="vuln-heading" className={shared.sectionTitle}>
          직접 공격하고 고친 취약점
        </h2>
        <ol className={styles.vulnList}>
          {vulnerabilities.map((vuln, index) => (
            <li key={vuln.id} className={styles.vuln}>
              <div className={styles.vulnHead}>
                <span className={styles.vulnNumber}>{index + 1}</span>
                <h3 className={styles.vulnName}>{vuln.name}</h3>
                <span className={styles.owaspBadge}>{vuln.owasp}</span>
                <span className={styles.week}>{vuln.week}</span>
              </div>

              <div className={styles.vulnBody}>
                <div className={`${styles.phase} ${styles.before}`}>
                  <p className={styles.phaseTitle}>공격 재현</p>
                  <p>{vuln.attack}</p>
                  <p className={styles.phaseTitle}>원인</p>
                  <p>{vuln.cause}</p>
                </div>
                <div className={`${styles.phase} ${styles.after}`}>
                  <p className={styles.phaseTitle}>수정</p>
                  <p>{vuln.fix}</p>
                  <div className={styles.fileRow}>
                    <code className={styles.file}>{vuln.file}</code>
                    <LinkButton href={getCodeUrl(vuln.file)} label="코드 보기" variant="secondary" size="sm" />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ----- 직접 해보기 ----- */}
      <section className={shared.section} aria-labelledby="try-heading">
        <h2 id="try-heading" className={shared.sectionTitle}>
          직접 해보기
        </h2>
        <p className={shared.sectionIntro}>
          NoSQL Injection을 막은 검색어 이스케이프를 브라우저에서 흉내 냈습니다. 같은 검색어가 이스케이프 전과 후에
          어떻게 다르게 해석되는지 비교해 보세요.
        </p>
        <div className={styles.tryFrame}>
          <RegexEscapeReplica />
        </div>
        <div>
          <LinkButton href="/practice/current/rate-limit" label="로그인 시도 제한 체험하기" variant="secondary" size="sm" />
        </div>
      </section>

      {/* ----- Top 10 ----- */}
      <section className={shared.section} aria-labelledby="top10-heading">
        <h2 id="top10-heading" className={shared.sectionTitle}>
          OWASP Top 10:2025
        </h2>
        <p className={shared.sectionIntro}>
          OWASP는 웹 보안 비영리 재단이고, Top 10은 실제 침해 데이터로 정리한 가장 흔하고 위험한 웹 취약점
          목록입니다. 각 항목 아래에 이번 학기 실습과 연결되는 부분을 적었습니다.
        </p>
        <ul className={styles.topGrid}>
          {owaspTop10.map((item) => (
            <li key={item.code} className={styles.topItem}>
              <div className={styles.topHead}>
                <span className={styles.topCode}>{item.code}</span>
                {item.isNew && <span className={styles.newBadge}>신규</span>}
              </div>
              <p className={styles.topName}>{item.nameKo}</p>
              <p className={styles.topEn}>{item.name}</p>
              <p className={styles.topRelated}>{item.related}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ----- 점검 지도 ----- */}
      <section className={shared.section} aria-labelledby="map-heading">
        <h2 id="map-heading" className={shared.sectionTitle}>
          내 코드 점검 지도
        </h2>
        <p className={shared.sectionIntro}>
          주차별로 만든 기능을 다시 보며, 이미 막은 것과 실제 서비스가 되려면 한 단계 더 필요한 것을 나눴습니다.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">주차 · 기능</th>
                <th scope="col">이미 막은 것</th>
                <th scope="col">한 단계 더</th>
                <th scope="col">분류</th>
              </tr>
            </thead>
            <tbody>
              {checkMap.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td className={styles.done}>{row.done}</td>
                  <td>{row.next}</td>
                  <td className={styles.category}>{row.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ----- 배운 원칙 ----- */}
      <section className={shared.section} aria-labelledby="principle-heading">
        <h2 id="principle-heading" className={shared.sectionTitle}>
          배운 원칙
        </h2>
        <div className={styles.principles}>
          {principles.map((principle) => (
            <article key={principle.title} className={styles.principle}>
              <h3 className={styles.principleTitle}>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
