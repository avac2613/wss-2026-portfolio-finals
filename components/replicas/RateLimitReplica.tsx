"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "./replicas.module.css";

// ----- 설정 -----

const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 5;

type LogItem = { id: number; text: string; blocked: boolean };

// ----- 로그인 시도 제한 복제품 -----

export default function RateLimitReplica() {
  const [count, setCount] = useState(0);
  const [windowStart, setWindowStart] = useState(0);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [now, setNow] = useState(0);

  const inWindow = windowStart > 0 && now - windowStart < WINDOW_MS;
  const used = inWindow ? count : 0;
  const blocked = used >= MAX_ATTEMPTS;
  const retryAfter = Math.max(0, Math.ceil((windowStart + WINDOW_MS - now) / 1000));

  useEffect(() => {
    if (count < MAX_ATTEMPTS) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [count]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const current = Date.now();
    setNow(current);

    let nextCount = count;
    let nextStart = windowStart;

    if (count === 0 || current - windowStart >= WINDOW_MS) {
      nextCount = 0;
      nextStart = current;
    }

    const isBlocked = nextCount >= MAX_ATTEMPTS;
    const attemptNumber = logs.length + 1;

    if (!isBlocked) nextCount += 1;

    setCount(nextCount);
    setWindowStart(nextStart);
    setLogs((prev) => [
      {
        id: attemptNumber,
        blocked: isBlocked,
        text: isBlocked
          ? `${attemptNumber}번째 시도: DB 조회 없이 즉시 차단`
          : `${attemptNumber}번째 시도: 이메일 또는 비밀번호가 올바르지 않습니다.`,
      },
      ...prev,
    ]);
  };

  const reset = () => {
    setCount(0);
    setWindowStart(0);
    setLogs([]);
    setNow(0);
  };

  return (
    <div className={styles.rateStage}>
      <form className={styles.rateForm} onSubmit={handleSubmit}>
        <label className={styles.rateField}>
          <span>이메일</span>
          <input className={styles.rateInput} type="email" value="test@example.com" readOnly />
        </label>
        <label className={styles.rateField}>
          <span>비밀번호</span>
          <input className={styles.rateInput} type="password" defaultValue="wrong-password" />
        </label>
        <button type="submit" className={styles.rateButton}>
          로그인 시도
        </button>
      </form>

      <div className={styles.rateStatus}>
        <p className={styles.rateLabel}>최근 1분 시도 횟수</p>
        <div className={styles.rateDots} aria-label={`${MAX_ATTEMPTS}번 중 ${used}번 사용`}>
          {Array.from({ length: MAX_ATTEMPTS }, (_, index) => (
            <span key={index} className={`${styles.rateDot} ${index < used ? styles.rateDotUsed : ""}`} />
          ))}
        </div>

        {blocked ? (
          <p className={`${styles.rateMessage} ${styles.rateBlocked}`} role="status">
            로그인 시도가 너무 많습니다. {retryAfter}초 후 다시 시도해주세요.
          </p>
        ) : (
          <p className={styles.rateMessage} role="status">
            남은 시도: {MAX_ATTEMPTS - used}번
          </p>
        )}

        {logs.length > 0 && (
          <>
            <ol className={styles.rateLog}>
              {logs.slice(0, 6).map((log) => (
                <li key={log.id} className={log.blocked ? styles.rateLogBlocked : ""}>
                  {log.text}
                </li>
              ))}
            </ol>
            <button type="button" className={styles.resetButton} onClick={reset}>
              처음으로
            </button>
          </>
        )}
      </div>
    </div>
  );
}
