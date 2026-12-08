import type { ProductPreview } from "../../types/product";
import AddToCart from "../cart/AddToCart";

interface ProductCardProps {
  product: ProductPreview;
  setSelectedProduct: (product: ProductPreview) => void;
}

export default function ProductCard({
  product,
  setSelectedProduct,
}: ProductCardProps) {
  return (
    <div
      onClick={() => setSelectedProduct(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setSelectedProduct(product);
        } //#TODO
      }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br from-[#FFFEFD] via-[#FFFAF7] to-[#FFF3ED] transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
    >
      {/* Product Image */}
      <div className="relative h-30 overflow-hidden bg-gray-50 sm:h-40">
        <img
          src={product.image || "/placeholder.png"}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-gray-700 shadow-sm backdrop-blur">
          {product.category || "Essentials"}
        </span>
      </div>

      {/* Product Details */}
      <div className="space-y-3 p-4">
        <h2 className="line-clamp-1 font-semibold text-gray-800 sm:text-base">
          {product.name}
        </h2>

        <div className="flex items-center justify-between">
          <p className="text-[17px] font-bold text-gray-900">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
          {/* #TODO */}
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <span className="text-yellow-500">★</span>
            {product.rating ?? "New"}
          </div>
        </div>

        <AddToCart product={product} />
      </div>
    </div>
  );
}
