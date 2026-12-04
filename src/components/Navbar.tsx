import { NavLink } from "react-router-dom";
import NavbarFooter from "./NavbarFooter";
import { useSelector, useDispatch } from "react-redux";
import { toggleSidebar } from "../features/uiSlice";
import type { RootState } from "../app/store";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const dispatch = useDispatch();

  const isSidebarOpen = useSelector(
    (state: RootState) => state.ui.isSidebarOpen,
  );

  return (
    <div
      className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300 ${
        isSidebarOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Logo Section */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 px-5">
        {isSidebarOpen && (
          <span className="text-xl font-bold tracking-tight text-gray-900">
            MyApp
          </span>
        )}

        <button
          onClick={() => dispatch(toggleSidebar())}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 active:scale-95"
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          title={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <span className="text-lg leading-none">«</span>
        </button>
      </div>

      {/* Navigation Section */}
      <nav className="flex-1 overflow-y-auto px-3 py-6">
        <ul className="flex flex-col gap-1.5">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                title={!isSidebarOpen ? link.label : undefined}
                className={({ isActive }) =>
                  `flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  } ${!isSidebarOpen ? "justify-center" : ""}`
                }
              >
                {isSidebarOpen ? link.label : link.label.charAt(0)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer Section */}
      <NavbarFooter />
    </div>
  );
}
