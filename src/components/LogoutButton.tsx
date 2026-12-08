import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LogOut, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import type { AppDispatch } from "../app/store";
import { logoutUser } from "../features/authSlice";

export default function LogoutButton() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      await dispatch(logoutUser()).unwrap();

      toast.success("Logged out successfully!");

      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Logout failed");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isLoggingOut}
      className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isLoggingOut ? (
        <Loader2 size={18} className="animate-spin" />
      ) : (
        <LogOut size={18} />
      )}

      {isLoggingOut ? "Logging out..." : "Logout"}
    </button>
  );
}
