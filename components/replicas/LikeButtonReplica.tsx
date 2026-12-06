"use client";

import { useState } from "react";
import styles from "./replicas.module.css";

// ----- 좋아요 버튼 복제품 -----

export default function LikeButtonReplica() {
  const [count, setCount] = useState(0);
  const isLiked = count > 0;

  return (
    <div className={styles.likeStage}>
      <button
        type="button"
        className={`${styles.likeButton} ${isLiked ? styles.liked : ""}`}
        onClick={() => setCount((prev) => prev + 1)}
        aria-label={`좋아요 누르기, 현재 ${count}개`}
      >
        <HeartIcon filled={isLiked} />
        <span className={styles.likeCount} key={count}>
          {count}
        </span>
      </button>

      <button type="button" className={styles.resetButton} onClick={() => setCount(0)} disabled={count === 0}>
        처음으로
      </button>
    </div>
  );
}

// ----- 아이콘 -----

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
