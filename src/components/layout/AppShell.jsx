import { Layout, Button, Space } from "antd";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/authSlice/authSlice";
import { useAuth } from "../../hooks/useAuth";
import { useAutoLogout } from "../../hooks/useAutoLogout";
import styles from "./AppShell.module.css";
import LanguageSwitch from "../LanguageSwitch/LanguageSwitch";
import LogoutButton from "../LogoutButton/LogoutButton";

const { Header, Content } = Layout;

export function AppShell({ children }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();

  useAutoLogout(user);

  return (
    <Layout className={styles.layout}>
      <Header className={styles.header}>
        <div className={styles.logo}>Docnova</div>
        <Space wrap>
          <LanguageSwitch />
          {user && (
            <LogoutButton
              label={t("logout")}
              onClick={() => {
                dispatch(logout());
                navigate("/login", { replace: true });
              }}
            />
          )}
        </Space>
      </Header>
      <Content className={styles.contentWrapper}>
        <div className={styles.innerContent}>{children}</div>
      </Content>
    </Layout>
  );
}
