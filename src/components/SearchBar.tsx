import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { Search, X } from "lucide-react";
import {
  searchProducts,
  fetchProducts,
  clearSearchResults,
} from "../features/productSlice";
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
        dispatch(clearSearchResults()); //#TODO revise
        dispatch(fetchProducts());
      } else {
        dispatch(searchProducts(search.trim()));
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search, dispatch]);

  return (
    <div className="w-full max-w-xl pb-2">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-9 text-sm text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
