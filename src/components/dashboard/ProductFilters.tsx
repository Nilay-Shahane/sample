import { ChevronDown, SlidersHorizontal, RotateCcw } from "lucide-react";

interface ProductFiltersProps {
  categories: string[];
  category: string;
  setCategory: (value: string) => void;

  priceRange: string;
  setPriceRange: (value: string) => void;

  minRating: number;
  setMinRating: (value: number) => void;

  sortBy: string;
  setSortBy: (value: string) => void;
}

export default function ProductFilters({
  categories,
  category,
  setCategory,
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
}: ProductFiltersProps) {
  const handleClearFilters = () => {
    setCategory("All");
    setPriceRange("all");
    setMinRating(0);
    setSortBy("default");
  };

  const selectStyles =
    "w-full min-w-0 appearance-none rounded-lg border border-orange-200 bg-[#F7F7F6] px-2.5 py-1.5 pr-8 text-sm font-medium text-gray-700 outline-none transition-all duration-200 hover:border-[#FF593D]/60 focus:border-[#FF593D] focus:bg-white focus:ring-2 focus:ring-[#FF593D]/15";

  const chevronStyles =
    "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-500";

  return (
    <div className="w-full rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
      {/* Header */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-[#FF593D]" />
          <h3 className="text-sm font-bold text-gray-800">Filters & Sorting</h3>
        </div>

        <button
          onClick={handleClearFilters}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-[#FF593D] transition hover:bg-orange-50"
        >
          <RotateCcw size={13} />
          Clear All
        </button>
      </div>

      {/* Filter Grid */}
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {/* Category */}
        <div className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Category
          </label>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectStyles}
            >
              <option value="All">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className={chevronStyles} />
          </div>
        </div>

        {/* Price */}
        <div className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Price Range
          </label>
          <div className="relative">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className={selectStyles}
            >
              <option value="all">All Prices</option>
              <option value="under500">Under ₹500</option>
              <option value="500to1000">₹500 – ₹1,000</option>
              <option value="1000to5000">₹1,000 – ₹5,000</option>
              <option value="above5000">Above ₹5,000</option>
            </select>
            <ChevronDown size={16} className={chevronStyles} />
          </div>
        </div>

        {/* Rating */}
        <div className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Customer Rating
          </label>
          <div className="relative">
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className={selectStyles}
            >
              <option value={0}>All Ratings</option>
              <option value={3}>3+ Stars</option>
              <option value={4}>4+ Stars</option>
              <option value={4.5}>4.5+ Stars</option>
            </select>
            <ChevronDown size={16} className={chevronStyles} />
          </div>
        </div>

        {/* Sorting */}
        <div className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Sort By
          </label>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={selectStyles}
            >
              <option value="default">Default</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>
            <ChevronDown size={16} className={chevronStyles} />
          </div>
        </div>
      </div>
    </div>
  );
}
