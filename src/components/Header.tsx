import { useSelector, useDispatch } from "react-redux";
import { toggleSidebar } from "../features/uiSlice";
import type { RootState } from "../app/store";

export default function Header() {
  const dispatch = useDispatch();
  const isSidebarOpen = useSelector(
    (state: RootState) => state.ui.isSidebarOpen,
  );
  return (
    <header className="flex z-1 h-16 items-center justify-between border-b border-gray-200 bg-white px-8">
      {!isSidebarOpen && (
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 shadow-sm transition-all duration-200 hover:bg-white hover:shadow-md active:scale-95"
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          »
        </button>
      )}
      {/* App Name */}
      <h1 className="text-lg font-semibold tracking-tight text-gray-900">
        My App
      </h1>
    </header>
  );
}
