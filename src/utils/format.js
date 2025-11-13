export const formatMoney = (value, currency = "EUR") => {
  if (value == null) return "-";
  try {
    return new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${value} ${currency}`;
  }
};

export const getStatusColor = (status) => {
  if (!status) return "default";
  const s = String(status).toUpperCase();
  if (s.includes("PAID")) return "green";
  if (s.includes("SAVED")) return "blue";
  if (s.includes("SENT")) return "cyan";
  if (s.includes("CANCEL")) return "red";
  return "default";
};
