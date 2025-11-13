import { Descriptions } from "antd";
import { formatMoney } from "../../utils/format";

export default function InvoiceAmounts({ invoice, currency, t }) {
  const { taxExclusiveAmount, taxInclusiveAmount, payableAmount } = invoice;

  return (
    <Descriptions title={t("amounts")} column={1} bordered size="small">
      <Descriptions.Item label={t("taxExclusive")}>
        {formatMoney(taxExclusiveAmount, currency)}
      </Descriptions.Item>
      <Descriptions.Item label={t("taxInclusive")}>
        {formatMoney(taxInclusiveAmount, currency)}
      </Descriptions.Item>
      <Descriptions.Item label={t("payableAmount")}>
        {formatMoney(payableAmount, currency)}
      </Descriptions.Item>
    </Descriptions>
  );
}
