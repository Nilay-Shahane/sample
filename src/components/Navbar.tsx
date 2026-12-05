
import { NavLink } from "react-router-dom";
import NavbarFooter from "./NavbarFooter";
import { useSelector, useDispatch } from "react-redux";
import { toggleSidebar } from "../features/uiSlice";
import type { RootState } from "../app/store";

import {
  Home,
  Info,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const dispatch = useDispatch();

  const isSidebarOpen = useSelector(
    (state: RootState) => state.ui.isSidebarOpen,
  );

  return (
    <aside
      className={`fixed left-0 top-0 z-50 flex h-screen flex-col border-r border-gray-100 bg-white transition-all duration-300 ${
        isSidebarOpen ? "w-65" : "w-20"
      }`}
    >
      {/* Logo Section */}
      <div
        className={`flex h-16 shrink-0 items-center ${
          isSidebarOpen ? "justify-between px-5" : "justify-center"
        }`}
      >
        {isSidebarOpen && (
          <span className="text-3xl font-extrabold tracking-tight text-slate-950">
            samaan<span className="text-[#FF593D]">.</span>
          </span>
        )}

        {!isSidebarOpen && (
          <span className="text-3xl font-extrabold text-slate-950">
            s<span className="text-[#FF593D]">.</span>
          </span>
        )}

        <button
          onClick={() => dispatch(toggleSidebar())}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
          title={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isSidebarOpen ? (
            <PanelLeftClose size={19} />
          ) : (
            <PanelLeftOpen size={19} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-1">
        <ul className="flex flex-col gap-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  title={!isSidebarOpen ? link.label : undefined}
                  className={({ isActive }) =>
                    `group flex h-12 items-center gap-4 rounded-xl px-4 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-[#FFF0ED] text-[#FF593D]"
                        : "text-slate-700 hover:bg-gray-50 hover:text-slate-950"
                    } ${!isSidebarOpen ? "justify-center px-0" : ""}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={21}
                        strokeWidth={isActive ? 2.2 : 1.9}
                        className="shrink-0"
                      />

                      {isSidebarOpen && (
                        <span>{link.label}</span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>


        {/* Secondary Links */}
        <div className="flex flex-col gap-2">
          {[
            { label: "My Account", icon: "user" },
            { label: "Orders", icon: "package" },
            { label: "Cart", icon: "cart" },
          ].map((item) => (
            <div
              key={item.label}
              title={!isSidebarOpen ? item.label : undefined}
              className={`flex h-12 cursor-pointer items-center gap-4 rounded-xl px-4 text-sm font-semibold text-slate-700 transition hover:bg-gray-50 ${
                !isSidebarOpen ? "justify-center px-0" : ""
              }`}
            >
              {item.icon === "user" && (
                <span className="text-xl">♙</span>
              )}
              {item.icon === "package" && (
                <span className="text-xl">♧</span>
              )}
              {item.icon === "cart" && (
                <span className="text-xl">🛒</span>
              )}

              {isSidebarOpen && (
                <span>{item.label}</span>
              )}

              {item.icon === "cart" && isSidebarOpen && (
                <span className="ml-auto flex h-6 min-w-6 items-center justify-center rounded-full bg-[#FF593D] px-1.5 text-xs font-bold text-white">
                  0
                </span>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="shrink-0">
        

        <NavbarFooter />
      </div>
    </aside>
  );
}
