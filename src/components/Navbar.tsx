import { NavLink } from "react-router-dom";
import NavbarFooter from "./NavbarFooter";

import { useDispatch } from "react-redux";
import { toggleSidebar } from "../features/uiSlice";
import type { AppDispatch } from "../app/store";

import {
  Home,
  Info,
  Mail,
  CircleUserRound,
  PanelLeftClose,
} from "lucide-react";

const links = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/contact", label: "Contact", icon: Mail },
  { to: "/profile", label: "Profile", icon: CircleUserRound },
];

export default function Navbar() {
  const dispatch = useDispatch<AppDispatch>();

  // On mobile, close the sidebar after tapping a link
  const handleLinkClick = () => {
    if (window.innerWidth < 768) dispatch(toggleSidebar());
  };

  return (
    <aside className="flex h-full w-full flex-col bg-white">
      {/* Logo + collapse button */}
      <div className="flex h-14 shrink-0 items-center justify-between px-3">
        <span className="text-[30px] font-extrabold tracking-tight text-slate-950">
          samaan<span className="text-[#FF593D]">.</span>
        </span>

        <button
          onClick={() => dispatch(toggleSidebar())}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
        >
          <PanelLeftClose size={17} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        <ul className="flex flex-col gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[16px] font-semibold transition-colors duration-200 ${
                    isActive
                      ? "bg-[#FFF0ED] text-[#FF593D]"
                      : "text-slate-700 hover:bg-gray-50 hover:text-slate-950"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={18}
                      strokeWidth={isActive ? 2.2 : 1.9}
                      className="shrink-0"
                    />
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="shrink-0">
        <NavbarFooter />
      </div>
    </aside>
  );
}
