import { Descriptions, Tag } from "antd";
import { getStatusColor } from "../../utils/format";

export default function InvoiceGeneralInfo({ invoice, t }) {
  const {
    invoiceNumber,
    issueDate,
    dueDate,
    customerName,
    supplierName,
    status,
    documentType,
    id,
  } = invoice;

  return (
    <Descriptions title={t("generalInfo")} column={1} bordered size="small">
      <Descriptions.Item label={t("invoiceNumber")}>
        {invoiceNumber}
      </Descriptions.Item>
      <Descriptions.Item label={t("date")}>{issueDate}</Descriptions.Item>
      <Descriptions.Item label={t("dueDate")}>{dueDate}</Descriptions.Item>
      <Descriptions.Item label={t("customer")}>
        {customerName}
      </Descriptions.Item>
      <Descriptions.Item label={t("supplier")}>
        {supplierName}
      </Descriptions.Item>
      <Descriptions.Item label={t("status")}>
        <Tag color={getStatusColor(status)}>{status || "-"}</Tag>
      </Descriptions.Item>
      <Descriptions.Item label={t("documentType")}>
        {documentType}
      </Descriptions.Item>
      <Descriptions.Item label="ID">{id}</Descriptions.Item>
    </Descriptions>
  );
}
