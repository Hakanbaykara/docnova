import styles from "./LanguageSwitch.module.css";
import { useTranslation } from "react-i18next";

export default function LanguageSwitch() {
  const { i18n } = useTranslation();
  const current = i18n.language;

  const change = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className={styles.wrapper}>
      <button
        className={`${styles.button} ${current === "tr" ? styles.active : ""}`}
        onClick={() => change("tr")}
      >
        TR
      </button>

      <button
        className={`${styles.button} ${current === "en" ? styles.active : ""}`}
        onClick={() => change("en")}
      >
        EN
      </button>
    </div>
  );
}
