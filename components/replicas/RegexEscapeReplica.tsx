"use client";

import { useState } from "react";
import styles from "./replicas.module.css";

// ----- 예시 상품 -----

const products = ["머그컵", "텀블러", "에코백", "스티커 세트", "유리컵"];

// ----- 이스케이프 -----

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function search(pattern: string) {
  try {
    const regex = new RegExp(pattern, "i");
    return { matches: products.filter((product) => regex.test(product)), error: false };
  } catch {
    return { matches: [], error: true };
  }
}

// ----- 검색어 이스케이프 체험 -----

export default function RegexEscapeReplica() {
  const [query, setQuery] = useState(".*");
  const trimmed = query.trim().slice(0, 30);

  const unsafe = trimmed ? search(trimmed) : { matches: products, error: false };
  const safePattern = escapeRegExp(trimmed);
  const safe = trimmed ? search(safePattern) : { matches: products, error: false };

  return (
    <div className={styles.regexStage}>
      <label className={styles.rateField}>
        <span>검색어</span>
        <input
          className={styles.rateInput}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          maxLength={30}
          spellCheck={false}
        />
      </label>
      <p className={styles.regexHint}>
        컵, .*, ( 처럼 바꿔 입력해 보세요. 예시 상품: {products.join(", ")}
      </p>

      <div className={styles.regexCompare}>
        <div className={`${styles.regexPanel} ${styles.regexBefore}`}>
          <p className={styles.regexTitle}>이스케이프 없이</p>
          <code className={styles.regexCode}>{`{ $regex: "${trimmed}" }`}</code>
          {unsafe.error ? (
            <p className={styles.regexResult}>정규식 문법 오류로 서버 에러가 납니다.</p>
          ) : (
            <p className={styles.regexResult}>
              {unsafe.matches.length}개 검색: {unsafe.matches.join(", ") || "없음"}
            </p>
          )}
        </div>

        <div className={`${styles.regexPanel} ${styles.regexAfter}`}>
          <p className={styles.regexTitle}>escapeRegExp 적용 후</p>
          <code className={styles.regexCode}>{`{ $regex: "${safePattern}" }`}</code>
          <p className={styles.regexResult}>
            {safe.matches.length}개 검색: {safe.matches.join(", ") || "없음"}
          </p>
        </div>
      </div>
    </div>
  );
}
