interface NoProductProps {
  search: string;
}
import { SearchX, ShoppingBag } from "lucide-react";

export default function NoProduct({ search }: NoProductProps) {
  return (
    <div>
      <div className="col-span-full flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-dashed border-orange-200">
        {/* Icon */}
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full shadow-sm bg-white">
          {search.trim() ? (
            <SearchX size={36} strokeWidth={1.6} />
          ) : (
            <ShoppingBag size={36} strokeWidth={1.6} />
          )}
        </div>

        {/* Heading */}
        <h2 className="text-xl font-bold tracking-tight text-gray-800 sm:text-2xl">
          {search.trim() ? "No matches found" : "Nothing to see here yet"}
        </h2>

        {/* Description */}
        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
          {search.trim()
            ? `We couldn't find any products matching "${search}". Try a different keyword.`
            : "Looks like our shelves are empty right now. Check back soon for exciting finds!"}
        </p>

        {/* Clear Search */}
        {search.trim() && (
          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-xl bg-[#FF593D] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition-all hover:-translate-y-0.5 hover:bg-[#e94730] active:translate-y-0"
          >
            Explore all products
          </button>
        )}
      </div>
    </div>
  );
}
