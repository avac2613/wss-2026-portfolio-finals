import styles from "./restorations.module.css";

// ----- 메뉴 데이터 -----

const menu = [
  { category: "Coffee", items: ["Black Coffee", "Cafe Latte", "Espresso"] },
  { category: "Tea", items: ["Hibiscus", "Green Tea", "Iced Tea"] },
  { category: "Milk", items: ["Hot", "Cold"] },
];

// ----- 카페 메뉴판 -----

export default function CafeMenu() {
  return (
    <div className={styles.menuBoard}>
      <p className={styles.menuName}>Cafe Menu</p>
      <div className={styles.menuColumns}>
        {menu.map((group) => (
          <section key={group.category} className={styles.menuGroup} aria-label={group.category}>
            <h4 className={styles.menuCategory}>{group.category}</h4>
            <ul className={styles.menuItems}>
              {group.items.map((item) => (
                <li key={item} className={styles.menuItem}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
