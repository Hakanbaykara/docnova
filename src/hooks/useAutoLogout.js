import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

import { logout } from "../features/authSlice/authSlice";
import { ROUTES } from "../constants/routes";
export function useAutoLogout(user) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.expirationDate) return;

    const expiryTime = new Date(user.expirationDate).getTime();
    if (Number.isNaN(expiryTime)) return;

    const now = Date.now();
    if (expiryTime <= now) {
      dispatch(logout());
      navigate(ROUTES.login, { replace: true });
      return;
    }

    const timeoutId = setTimeout(() => {
      dispatch(logout());
      navigate(ROUTES.login, { replace: true });
    }, expiryTime - now);

    return () => clearTimeout(timeoutId);
  }, [user, dispatch, navigate]);
}
