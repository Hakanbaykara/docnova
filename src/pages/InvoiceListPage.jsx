import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Table, Typography, Alert, Card, Descriptions, Empty } from "antd";
import { useTranslation } from "react-i18next";
import {
  fetchInvoices,
  setSelectedInvoice,
} from "../features/invoiceSlice/invoiceSlice";
import { useInvoiceColumns } from "../components/invoice/useInvoiceColumns";
import { useAuth } from "../hooks/useAuth";
import styles from "./InvoiceListPage.module.css";
import InvoiceCompanyInfo from "../components/invoice/InvoiceCompanyInfo";

const { Title } = Typography;

export default function InvoiceListPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user: auth, company, companyId, token } = useAuth();
  const { invoices, loading, error } = useSelector((state) => state.invoice);

  useEffect(() => {
    if (!companyId || !token) return;
    dispatch(fetchInvoices({ companyId, token }));
  }, [companyId, token, dispatch]);

  const handleDetail = (record) => {
    dispatch(setSelectedInvoice(record));
    navigate(`/invoices/${record.id}`);
  };

  const columns = useInvoiceColumns({
    t,
    onDetail: handleDetail,
  });

  return (
    <div>
      <Title level={3} className={styles.margin}>
        {t("invoices")}
      </Title>

      <InvoiceCompanyInfo auth={auth} company={company} t={t} />

      {error && (
        <Alert
          message={error}
          type="error"
          showIcon
          className={styles.margin}
        />
      )}

      {!loading && !error && invoices.length === 0 ? (
        <Empty description="Hiç fatura bulunamadı" />
      ) : (
        <Table
          dataSource={invoices}
          columns={columns}
          loading={loading}
          rowKey={(record) => record.id}
        />
      )}
    </div>
  );
}
