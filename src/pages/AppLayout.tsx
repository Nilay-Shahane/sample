import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
export default function AppLayout() {
  const isSidebarOpen = useSelector(
    (state: RootState) => state.ui.isSidebarOpen,
  );
  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="w-64 shrink-0 border-r border-gray-200 bg-white">
          <Navbar />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-1 flex-1 flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center">
          <div className="flex-1">
            <Header />
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 px-5 py-5">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
