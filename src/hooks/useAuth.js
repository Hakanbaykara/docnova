import { useSelector } from "react-redux";

export function useAuth() {
  const user = useSelector((state) => state.auth.user);

  const company = user?.companies?.[0] ?? null;
  const companyId = company?.id ?? null;
  const token = user?.jwt ?? null;

  return {
    user,
    company,
    companyId,
    token,
    isAuthenticated: Boolean(user && token),
  };
}
