import { Package } from "lucide-react";
import type { ProductPreview } from "../../types/product";

interface ProductModalProps {
  selectedProduct: ProductPreview;
  setSelectedProduct: React.Dispatch<
    React.SetStateAction<ProductPreview | null>
  >;
  handleContinueShopping: () => void;
}

export default function ProductModal({
  selectedProduct,
  setSelectedProduct,
  handleContinueShopping,
}: ProductModalProps) {
  return (
    <div
      onClick={() => setSelectedProduct(null)}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#171717]/50 backdrop-blur-md sm:items-center sm:p-6 lg:p-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92dvh] w-full max-w-4xl animate-in slide-in-from-bottom-3 overflow-y-auto rounded-t-3xl bg-white shadow-2xl duration-300 fade-in sm:rounded-[2rem]"
      >
        {/* #TODO  upper css*/}
        {/* Close */}
        <button
          onClick={() => setSelectedProduct(null)}
          aria-label="Close product preview"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/90 text-sm text-gray-500 shadow-sm transition-all hover:rotate-90 hover:bg-[#FF593D] hover:text-white sm:right-5 sm:top-5 sm:h-10 sm:w-10"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2">
          {/* LEFT: Image */}
          <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[460px]">
            <img
              src={selectedProduct.image || "/placeholder.png"}
              alt={selectedProduct.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* RIGHT: Details */}
          <div className="flex flex-col justify-center gap-1 p-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 md:gap-5 md:p-5">
            {/* Header */}
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#FF593D]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400">
                  Product Preview
                </span>
              </div>

              <span className="inline-flex rounded-full bg-[#FFF0EB] px-3 py-1 text-xs font-semibold text-[#FF593D]">
                {selectedProduct.category || "Everyday Essentials"}
              </span>

              <h2
                id="product-title"
                className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#222222] sm:text-3xl lg:text-4xl"
              >
                {selectedProduct.name}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                A little something to make your everyday better.
              </p>
            </div>

            {/* Price */}
            <div className="border-b border-gray-100 pb-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Price
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-1 gap-y-0.5">
                <span className="text-2xl font-extrabold tracking-tight text-[#FF593D] sm:text-4xl">
                  ₹{selectedProduct.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-gray-400">
                  Inclusive of listed price
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-1">
              <div className="rounded-2xl bg-[#FAF9F7] p-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Rating
                </p>
                <p className="mt-1 text-base font-bold text-gray-800">
                  ⭐ {selectedProduct.rating ?? "New"}
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF9F7] p-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Category
                </p>
                <p className="mt-1 truncate text-base font-bold text-gray-800">
                  {selectedProduct.category || "Essentials"}
                </p>
              </div>
            </div>

            {/* COD */}
            <div className="flex items-center gap-3 rounded-2xl border border-[#FFE0D7] bg-[#FFF8F5] p-1">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF593D]">
                <Package size={20} strokeWidth={1.7} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-800">
                  Cash on Delivery
                </p>
                <p className="mt-0.5 text-xs leading-snug text-gray-500">
                  Pay when your order arrives at your doorstep.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-1">
              <button
                onClick={handleContinueShopping}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#FF593D] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF593D]/20 transition-all duration-300 hover:bg-[#e94730] active:scale-[0.98] sm:hover:-translate-y-1"
              >
                Continue Shopping
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <p className="hidden text-center text-[10px] font-medium uppercase tracking-[0.2em] text-gray-400 sm:block">
                GOOD FINDS. BETTER EVERYDAY. — samaan
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
