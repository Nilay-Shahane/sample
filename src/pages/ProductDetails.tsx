import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../app/store";
import {
  fetchProductById,
  clearSelectedProduct,
} from "../features/productSlice";
import AddToCart from "../components/cart/AddToCart";
export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();

  const { selectedProduct, detailsStatus, error } = useSelector(
    (state: RootState) => state.products,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }

    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [id, dispatch]);

  if (detailsStatus === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Loading product...</p>
      </div>
    );
  }

  if (detailsStatus === "failed") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <p className="text-red-500">{error}</p>
        <Link to="/home" className="text-[#FF593D]">
          Back to products
        </Link>
      </div>
    );
  }

  if (!selectedProduct) return null;

  return (
    <div className="w-full max-w-5xl px-4 py-4 ">
      {/* Breadcrumb */}
      <div className="mb-0 flex flex-wrap gap-1.5 text-xs text-gray-500 sm:text-sm">
        <Link to="/home" className="hover:text-[#FF593D]">
          Home
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-gray-900">
          {selectedProduct.name}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 md:gap-8">
        {/* Product Image */}
        <div className="h-[300px] overflow-hidden rounded-2xl sm:h-[420px]">
          <img
            src={selectedProduct.image || "/placeholder.png"}
            alt={selectedProduct.name}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#FF593D]">
            {selectedProduct.brand}
          </p>

          <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            {selectedProduct.name}
          </h1>

          {/* Rating */}
          <div className="mb-3 flex items-center gap-1.5 text-sm">
            <span className="text-yellow-500">★</span>
            <span className="font-semibold">{selectedProduct.rating}</span>
            <span className="text-gray-500">
              ({selectedProduct.reviewsCount} reviews)
            </span>
          </div>

          {/* Price */}
          <p className="mb-3 text-2xl font-extrabold text-[#FF593D]">
            ₹{selectedProduct.price.toLocaleString("en-IN")}
          </p>

          {/* Description */}
          <p className="mb-4 text-sm leading-6 text-gray-600">
            {selectedProduct.description}
          </p>

          {/* Category + Tags */}
          <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-gray-800">Category:</span>
            <span className="text-gray-600">{selectedProduct.category}</span>
            {selectedProduct.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-orange-50 px-3 py-1 text-xs text-[#FF593D]"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <AddToCart product={selectedProduct} />

            <Link
              to="/home"
              className="flex-1 rounded-xl border border-gray-300 px-6 py-2.5 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50 sm:flex-none"
            >
              Continue Shopping
            </Link>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            📦 Cash on Delivery Available
          </p>
        </div>
      </div>
    </div>
  );
}
