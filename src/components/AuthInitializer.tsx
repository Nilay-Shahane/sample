import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
import toast from "react-hot-toast";
import type { AppDispatch } from "../app/store";
import { checkAuth } from "../features/authSlice";

export default function AuthInitializer() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(checkAuth())
      .unwrap()
      .then(() => {
        console.log("Session restored");
      })
      .catch(() => {
        console.log("No active session");
        toast.error("Not authenticated");
      });
  }, [dispatch]);

  return <Outlet />;;
}
