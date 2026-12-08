import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { UserRound } from "lucide-react";

export default function NavbarFooter() {
  const name = useSelector((state: RootState) => state.auth.user?.name);
  return (
    <div className="w-full shrink-0 border-t border-gray-200 px-3 py-3">
      <div className="flex min-w-0 items-center gap-2.5">
        {/* Profile Avatar */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF0E9] text-xs font-bold uppercase text-[#FF593D]">
          {name?.charAt(0) || <UserRound size={16} />}
        </div>

        {/* User Name */}
        <p className="min-w-0 truncate text-[20px] font-semibold tracking-tight text-gray-800">
          <span className="font-normal text-[#FF593D]">Hello, </span>
          <span className="font-bold text-gray-900">
            {name?.split(" ")[0] || "Guest"}
          </span>
        </p>
      </div>
    </div>
  );
}
