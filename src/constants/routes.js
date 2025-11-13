export const ROUTES = {
  login: "/login",
  invoices: "/invoices",
  invoiceDetail: (id = ":id") => `/invoices/${id}`,
};
