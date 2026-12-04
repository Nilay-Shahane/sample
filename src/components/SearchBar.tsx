import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { searchUsers, fetchUsers } from "../features/mainSlice";
import type { AppDispatch } from "../app/store";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({ search, setSearch }: SearchBarProps) {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() === "") {
        dispatch(fetchUsers());
      } else {
        dispatch(searchUsers(search));
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search, dispatch]);

  return (
    <div className="w-full max-w-xl">
      <div className="relative">
        {/* Search Icon */}
        <svg
          className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
          <path strokeLinecap="round" strokeWidth="1.8" d="m16 16 4 4" />
        </svg>

        <input
          type="text"
          placeholder="Search users by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-12 text-sm text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
        />

        {/* Clear Button */}
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
            aria-label="Clear search"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m6 6 12 12M18 6 6 18"
              />
            </svg>
          </button>
        )}
      </div>

      <p className="mt-2 text-xs text-gray-400">
        Search across registered users
      </p>
    </div>
  );
}
