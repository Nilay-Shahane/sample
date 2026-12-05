
import { Link } from "react-router-dom";

export default function LandingNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 shadow-[0_4px_20px_rgba(15,23,42,0.04)] backdrop-blur-md">
      <div className="mx-auto flex h-[75px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-1">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center animate-nav-down"
        >
          <span className="text-4xl font-extrabold tracking-tight text-[#111827]">
            samaan<span className="text-[#FF593D]">.</span>
          </span>
        </Link>

        {/* Authentication Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="animate-nav-right rounded-xl border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-200 hover:border-gray-500 hover:bg-gray-50"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            className="animate-nav-right-delayed rounded-xl bg-[#FF593D] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ed4930] hover:shadow-md active:scale-95"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </header>
  );
}
