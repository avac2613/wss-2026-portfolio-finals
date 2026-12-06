"use client";

import { useState, type FormEvent } from "react";
import styles from "./restorations.module.css";

// ----- 입력 폼 & 볼륨 -----

export default function InputForm() {
  const [volume, setVolume] = useState(25);
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(`제출 완료: 현재 볼륨은 ${volume}입니다.`);
  };

  return (
    <form className={styles.inputForm} onSubmit={handleSubmit}>
      <h4 className={styles.panelTitle}>Input Type</h4>

      <div className={styles.buttonRow}>
        <button type="button" className={styles.plainButton} onClick={() => setNotice("Click Me! 버튼을 눌렀습니다.")}>
          Click Me!
        </button>
        <button type="button" className={styles.plainButton} onClick={() => setNotice("Click Me!!! 버튼을 눌렀습니다.")}>
          Click Me!!!
        </button>
      </div>

      <label className={styles.row}>
        <span>Select your favorite color</span>
        <input type="color" className={styles.color} defaultValue="#ff85a2" />
      </label>

      <label className={styles.row}>
        <span>Birthday</span>
        <input type="date" className={styles.input} />
      </label>

      <label className={styles.row}>
        <span>Birthmonth (Month and year)</span>
        <input type="month" className={styles.input} />
      </label>

      <label className={styles.row}>
        <span>Email</span>
        <input type="email" className={styles.input} placeholder="example@email.com" />
      </label>

      <label className={styles.row}>
        <span>File</span>
        <input type="file" className={styles.file} />
      </label>

      <label className={styles.row}>
        <span>Quantity (between 1 and 5)</span>
        <input type="number" className={styles.input} min={1} max={5} defaultValue={1} />
      </label>

      <label className={styles.row}>
        <span>Volume (between 0 and 50)</span>
        <span className={styles.rangeWrap}>
          <input
            type="range"
            className={styles.range}
            min={0}
            max={50}
            step={1}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
          />
          <output className={styles.rangeValue}>{volume}</output>
        </span>
      </label>

      <button type="submit" className={styles.submit}>
        Submit
      </button>

      {notice && (
        <p className={`${styles.message} ${styles.messageSuccess}`} role="status">
          {notice}
        </p>
      )}
    </form>
  );
}
