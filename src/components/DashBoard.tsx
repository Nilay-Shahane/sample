import { useEffect, useState, useMemo } from "react";
import { fetchProducts } from "../features/productSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import type { ProductPreview } from "../types/product";
import { useNavigate } from "react-router-dom";
//#TODO remove a TODO
// import NoProduct from "./dashboard/NoProduct";
import ProductModal from "./dashboard/ProductModal";
import ProductCard from "./dashboard/ProductCard";
import ProductFilters from "./dashboard/ProductFilters";

interface DashBoardProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function DashBoard({ search, setSearch }: DashBoardProps) {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { products, searchResults, productsStatus, searchStatus, error } =
    useSelector((state: RootState) => state.products);

  const [selectedProduct, setSelectedProduct] = useState<ProductPreview | null>(
    null,
  );

  const [category, setCategory] = useState("All");

  const [priceRange, setPriceRange] = useState("all");

  const [minRating, setMinRating] = useState(0);

  const [sortBy, setSortBy] = useState("default");

  const sortedProducts = useMemo(() => {
    // 1. Select products
    const baseProducts = search.trim() ? searchResults : products;

    // 2. Category filtering
    const categoryFiltered = baseProducts.filter((product) => {
      if (category === "All") {
        return true;
      }

      return product.category === category;
    });

    // 3. Price filtering
    const priceFiltered = categoryFiltered.filter((product) => {
      switch (priceRange) {
        case "under500":
          return product.price < 500;

        case "500to1000":
          return product.price >= 500 && product.price <= 1000;

        case "1000to5000":
          return product.price > 1000 && product.price <= 5000;

        case "above5000":
          return product.price > 5000;

        default:
          return true;
      }
    });

    // 4. Rating filtering
    const ratingFiltered = priceFiltered.filter(
      (product) => (product.rating ?? 0) >= minRating,
    );

    // 5. Sorting
    const sorted = [...ratingFiltered].sort((a, b) => {
      if (sortBy === "lowToHigh") {
        return a.price - b.price;
      }

      if (sortBy === "highToLow") {
        return b.price - a.price;
      }

      return 0;
    });

    return sorted;
  }, [
    products,
    searchResults,
    search,
    category,
    priceRange,
    minRating,
    sortBy,
  ]);

  const categories = useMemo(() => {
    return [
      ...new Set(
        products
          .map((product) => product.category)
          .filter((category): category is string => Boolean(category)), //#TODO
      ),
    ];
  }, [products]);

  useEffect(() => {
    if (productsStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, productsStatus]);

  const handleContinueShopping = () => {
    if (!selectedProduct) return;

    navigate(`/product/${selectedProduct._id}`);
    setSelectedProduct(null);
  };

  if (productsStatus === "loading") {
    return <p className="text-base text-gray-600">Loading products...</p>;
  }

  if (productsStatus === "failed") {
    return <p className="text-base text-red-600">{error}</p>;
  }

  if (searchStatus === "loading") {
    return <p className="text-base text-gray-600">Searching products...</p>;
  }
  //#TODO check use

  return (
    <>
      <div className="flex flex-col gap-4">
        <ProductFilters
          categories={categories}
          category={category}
          setCategory={setCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          minRating={minRating}
          setMinRating={setMinRating}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                setSelectedProduct={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <h3 className="text-xl font-semibold text-gray-800">
              No products found
            </h3>
            <p className="mt-1.5 text-base text-gray-500">
              Try changing your search or filters.
            </p>
            <button
              onClick={() => {
                setCategory("All");
                setPriceRange("all");
                setMinRating(0);
                setSortBy("default");
                setSearch("");
              }}
              className="mt-4 rounded-lg bg-[#FF593D] px-4 py-2 text-base text-white hover:bg-[#e94b32]"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductModal
          selectedProduct={selectedProduct}
          setSelectedProduct={() => setSelectedProduct(null)}
          // #TODO
          // function
          // consistency
          // in
          // calling
          handleContinueShopping={handleContinueShopping}
        />
      )}
    </>
  );
}
