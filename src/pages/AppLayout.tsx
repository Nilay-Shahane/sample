import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { useEffect } from "react";
import { fetchCart } from "../features/cartSlice";
import { toggleSidebar } from "../features/uiSlice";

export default function AppLayout() {
  const isSidebarOpen = useSelector(
    (state: RootState) => state.ui.isSidebarOpen,
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#FFFEF9] via-[#FFFAF7] to-[#FFF3ED]">
      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}

      {/* Sidebar: overlay on mobile, sticky column on md+ */}
      {isSidebarOpen && (
        <div className="fixed inset-y-0 left-0 z-40 w-64 max-w-[80vw] border-r border-gray-100 bg-white md:sticky md:top-0 md:z-auto md:h-screen md:w-52 md:max-w-none md:shrink-0">
          <Navbar />
        </div>
      )}

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 px-3 py-4 sm:px-5 sm:py-5">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
