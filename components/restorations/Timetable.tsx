import styles from "./restorations.module.css";

// ----- 시간표 데이터 -----

const days = ["월", "화", "수", "목", "금"];
const periods = [1, 2, 3, 4, 5, 6, 7];

interface Course {
  name: string;
  day: number;
  start: number;
  end: number;
  tone: "pink" | "yellow" | "peach";
}

const courses: Course[] = [
  { name: "ELCM", day: 0, start: 3, end: 4, tone: "yellow" },
  { name: "웹프로그래밍", day: 0, start: 6, end: 7, tone: "pink" },
  { name: "웹프로그래밍", day: 1, start: 1, end: 2, tone: "pink" },
  { name: "한국수화언어", day: 1, start: 3, end: 4, tone: "peach" },
  { name: "서버구축및운영실습", day: 1, start: 6, end: 7, tone: "yellow" },
  { name: "서버구축및운영실습", day: 2, start: 1, end: 2, tone: "yellow" },
  { name: "EGC III", day: 2, start: 3, end: 4, tone: "pink" },
  { name: "네트워크보안", day: 3, start: 1, end: 4, tone: "peach" },
];

const toneClass = {
  pink: styles.tonePink,
  yellow: styles.toneYellow,
  peach: styles.tonePeach,
};

// ----- 시간표 -----

export default function Timetable() {
  return (
    <div className={styles.timetable}>
      <div className={`${styles.headCell} ${styles.corner}`}>
        시간
      </div>
      {days.map((day, dayIndex) => (
        <div key={day} className={styles.headCell} style={{ gridColumn: dayIndex + 2, gridRow: 1 }}>
          {day}
        </div>
      ))}

      {periods.map((period) => (
        <div key={`time-${period}`} className={styles.timeCell} style={{ gridColumn: 1, gridRow: period + 1 }}>
          {period}
        </div>
      ))}

      {periods.map((period) =>
        days.map((day, dayIndex) => (
          <div
            key={`empty-${day}-${period}`}
            className={styles.emptyCell}
            style={{ gridColumn: dayIndex + 2, gridRow: period + 1 }}
            aria-hidden="true"
          />
        )),
      )}

      {courses.map((course) => (
        <div
          key={`${course.name}-${course.day}-${course.start}`}
          className={`${styles.course} ${toneClass[course.tone]}`}
          style={{ gridColumn: course.day + 2, gridRow: `${course.start + 1} / ${course.end + 2}` }}
        >
          {course.name}
        </div>
      ))}
    </div>
  );
}
