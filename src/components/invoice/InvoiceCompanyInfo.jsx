import { Card, Descriptions } from "antd";
import styles from "./InvoiceCompanyInfo.module.css";

export default function InvoiceCompanyInfo({ auth, company, t }) {
  if (!auth || !company) return null;

  return (
    <Card className={styles.card}>
      <Descriptions column={2} title={t("generalInfo")}>
        <Descriptions.Item label={t("email")}>
          {auth.user?.email}
        </Descriptions.Item>
        <Descriptions.Item label={t("companyName")}>
          {company.name}
        </Descriptions.Item>
        <Descriptions.Item label={t("companyId")}>
          {company.id}
        </Descriptions.Item>
        <Descriptions.Item label={t("jwtExpiration")}>
          {auth.expirationDate}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
