import { useMemo } from "react";
import {
  StatusCell,
  PaymentStatusCell,
  TotalCell,
  DetailButtonCell,
} from "./InvoiceTableCells";

export function useInvoiceColumns({ t, onDetail }) {
  return useMemo(
    () => [
      {
        title: t("invoiceNumber"),
        dataIndex: "invoiceNumber",
        key: "invoiceNumber",
      },
      {
        title: t("customer"),
        dataIndex: "customerName",
        key: "customerName",
      },
      {
        title: t("date"),
        dataIndex: "issueDate",
        key: "issueDate",
      },
      {
        title: t("status"),
        key: "status",
        render: (_, record) => <StatusCell status={record?.status} />,
      },
      {
        title: t("paymentStatus"),
        key: "paymentStatus",
        render: (_, record) => (
          <PaymentStatusCell status={record?.paymentDetails?.paymentStatus} />
        ),
      },
      {
        title: t("total"),
        key: "totalAmount",
        align: "right",
        render: (_, record) => {
          const amount =
            record?.paymentDetails?.totalAmount ?? record?.payableAmount;
          return <TotalCell amount={amount} currency={record?.currency} />;
        },
      },
      {
        title: "",
        key: "action",
        render: (_, record) => (
          <DetailButtonCell
            record={record}
            label={t("detail")}
            onDetail={onDetail}
          />
        ),
      },
    ],
    [t, onDetail]
  );
}
