import { Descriptions, Space, Tag } from "antd";
import { formatMoney, getStatusColor } from "../../utils/format";
import styles from "./InvoicePaymentDetails.module.css";

export default function InvoicePaymentDetails({ payment, currency, t }) {
  const {
    paymentStatus,
    totalAmount,
    paidAmount,
    remainingAmount,
    paymentDate,
  } = payment;

  return (
    <Space direction="vertical" size={16} className={styles.fullWidth}>
      <Descriptions
        title={t("paymentDetails")}
        column={1}
        bordered
        size="small"
      >
        <Descriptions.Item label={t("paymentStatus")}>
          <Tag color={getStatusColor(paymentStatus)}>
            {paymentStatus || "-"}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t("total")}>
          {formatMoney(totalAmount, currency)}
        </Descriptions.Item>
        <Descriptions.Item label={t("paidAmount")}>
          {formatMoney(paidAmount, currency)}
        </Descriptions.Item>
        <Descriptions.Item label={t("remainingAmount")}>
          {formatMoney(remainingAmount, currency)}
        </Descriptions.Item>
        <Descriptions.Item label={t("paymentDate")}>
          {paymentDate || "-"}
        </Descriptions.Item>
      </Descriptions>
    </Space>
  );
}
