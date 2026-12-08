import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toggleSidebar } from "../features/uiSlice";
import type { RootState, AppDispatch } from "../app/store";

import { ShoppingCart, PanelLeftOpen } from "lucide-react";

import LogoutButton from "./LogoutButton";

export default function Header() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const isSidebarOpen = useSelector(
    (state: RootState) => state.ui.isSidebarOpen,
  );

  const { cart } = useSelector((state: RootState) => state.cart);

  const cartCount =
    cart?.items.reduce((total, item) => total + item.quantity, 0) ?? 0;

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-gray-100 bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        {!isSidebarOpen && (
          <>
            {/* Expand Sidebar */}
            <button
              onClick={() => dispatch(toggleSidebar())}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-[#FF593D] active:scale-95"
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <PanelLeftOpen size={18} />
            </button>

            {/* Logo */}
            <span
              className="cursor-pointer text-[30px] font-extrabold tracking-tight text-slate-950"
              onClick={() => navigate("/home")}
            >
              samaan<span className="text-[#FF593D]">.</span>
            </span>
          </>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Cart Button */}
        <button
          onClick={() => navigate("/cart")}
          className="group relative flex h-9 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-gray-700 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-[#FF593D] active:scale-95"
        >
          <span className="relative">
            <ShoppingCart
              size={17}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:-rotate-6"
            />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF593D] px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </span>

          <span className="text-[13px] font-semibold">Cart</span>
        </button>

        {/* Logout */}
        <LogoutButton />
      </div>
    </header>
  );
}
