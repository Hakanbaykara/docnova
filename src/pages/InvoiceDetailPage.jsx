import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Card, Descriptions, Button, Row, Col } from "antd";
import { useTranslation } from "react-i18next";
import InvoiceAmounts from "../components/invoice/InvoiceAmounts";
import InvoicePaymentDetails from "../components/invoice/InvoicePaymentDetails";
import InvoiceGeneralInfo from "../components/invoice/InvoiceGeneralInfo";

export default function InvoiceDetailPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const selectedInvoice = useSelector((state) => state.invoice.selectedInvoice);

  if (!selectedInvoice) {
    return (
      <Card>
        <p>{t("noInvoiceSelected")}</p>
        <Button type="primary" onClick={() => navigate("/invoices")}>
          {t("backToList")}
        </Button>
      </Card>
    );
  }

  const currency = selectedInvoice.currency || "";
  const payment = selectedInvoice.paymentDetails || {};
  const titleSuffix = selectedInvoice.invoiceNumber || selectedInvoice.id;

  return (
    <Card
      title={`${t("invoiceDetail")} - ${titleSuffix}`}
      extra={
        <Button onClick={() => navigate("/invoices")}>{t("backToList")}</Button>
      }
    >
      {selectedInvoice && currency && t && (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={12}>
            <InvoiceGeneralInfo invoice={selectedInvoice} t={t} />
          </Col>
          <Col xs={24} lg={12}>
            <InvoiceAmounts
              invoice={selectedInvoice}
              currency={currency}
              t={t}
            />
            <InvoicePaymentDetails
              payment={payment}
              currency={currency}
              t={t}
            />
          </Col>
        </Row>
      )}
    </Card>
  );
}
