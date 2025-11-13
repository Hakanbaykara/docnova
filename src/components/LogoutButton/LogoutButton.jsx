import { LogoutOutlined } from "@ant-design/icons";
import styles from "./LogoutButton.module.css";

export default function LogoutButton({ label = "Çıkış", onClick }) {
  return (
    <button className={styles.button} onClick={onClick}>
      <LogoutOutlined className={styles.icon} />
      {label}
    </button>
  );
}
