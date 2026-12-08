import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import type { AppDispatch } from "../app/store";
import { checkAuth } from "../features/authSlice";

export default function AuthInitializer() {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  const isAuthPage =
    location.pathname.includes("/login") ||
    location.pathname.includes("/signup");

  useEffect(() => {
    dispatch(checkAuth())
      .unwrap()
      .then(() => {
        console.log("Session restored");
      })
      .catch(() => {
        console.log("No active session");
        if (!isAuthPage) toast.error("Not authenticated");
      });
  }, [dispatch, isAuthPage]);

  return <Outlet />;
}
