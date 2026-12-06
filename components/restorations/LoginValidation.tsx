"use client";

import { useState, type FormEvent } from "react";
import styles from "./restorations.module.css";

// ----- 로그인 입력값 검사 -----

export default function LoginValidation() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (userId.trim().length < 6) {
      setMessage({ type: "error", text: "아이디는 6자 이상 입력해야 합니다." });
      return;
    }
    if (password.trim() === "") {
      setMessage({ type: "error", text: "비밀번호를 입력해 주세요." });
      return;
    }
    setMessage({ type: "success", text: `${userId}님, 입력 형식이 올바릅니다.` });
  };

  return (
    <div className={styles.loginWrap}>
      {/* ----- 로그인 ----- */}
      <form className={styles.panel} onSubmit={handleLogin} noValidate>
        <h4 className={styles.panelTitle}>로그인</h4>

        <label className={styles.field}>
          <span>아이디 (6자 이상)</span>
          <input
            className={styles.input}
            type="text"
            value={userId}
            onChange={(event) => {
              setUserId(event.target.value);
              setMessage(null);
            }}
            autoComplete="off"
          />
        </label>

        <label className={styles.field}>
          <span>비밀번호</span>
          <input
            className={styles.input}
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setMessage(null);
            }}
            autoComplete="off"
          />
        </label>

        <button type="submit" className={styles.submit}>
          로그인
        </button>

        {message && (
          <p
            className={`${styles.message} ${message.type === "error" ? styles.messageError : styles.messageSuccess}`}
            role="status"
          >
            {message.text}
          </p>
        )}
      </form>

      {/* ----- 배송 정보 ----- */}
      <form className={styles.panel} onSubmit={(event) => event.preventDefault()}>
        <h4 className={styles.panelTitle}>배송 정보</h4>

        <label className={styles.field}>
          <span>Search</span>
          <input className={styles.input} type="search" />
        </label>

        <label className={styles.field}>
          <span>URL</span>
          <input className={styles.input} type="url" placeholder="https://example.com" />
        </label>

        <label className={styles.field}>
          <span>Email</span>
          <input className={styles.input} type="email" placeholder="example@email.com" />
        </label>
      </form>
    </div>
  );
}
