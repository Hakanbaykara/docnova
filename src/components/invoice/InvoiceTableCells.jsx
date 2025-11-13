import { Tag, Button } from "antd";
import { formatMoney, getStatusColor } from "../../utils/format";

import styles from "./InvoiceTableCells.module.css";

export function StatusCell({ status }) {
  return <Tag color={getStatusColor(status)}>{status || "-"}</Tag>;
}

export function PaymentStatusCell({ status }) {
  return <Tag color={getStatusColor(status)}>{status || "-"}</Tag>;
}

export function TotalCell({ amount, currency }) {
  return <span>{formatMoney(amount, currency || "EUR")}</span>;
}

export function DetailButtonCell({ record, label, onDetail }) {
  return (
    <Button
      type="primary"
      size="middle"
      onClick={() => onDetail(record)}
      className={styles.button}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0px 3px 8px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {label}
    </Button>
  );
}
