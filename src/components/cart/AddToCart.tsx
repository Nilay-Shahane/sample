import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../app/store";
import type { ProductPreview } from "../../types/product";

import { addToCart, updateCartQuantity } from "../../features/cartSlice";
import toast from "react-hot-toast";

interface AddToCartProps {
  product: ProductPreview;
}

export default function AddToCart({ product }: AddToCartProps) {
  const dispatch = useDispatch<AppDispatch>();

  const { cart, status } = useSelector((state: RootState) => state.cart);

  const cartItem = cart?.items.find((item) => item.product._id === product._id);

  const quantity = cartItem?.quantity ?? 0;

  const isCartReady = cart !== null;
  const isLoading = status === "loading";

  const handleAddToCart = async () => {
    try {
      await dispatch(addToCart(product._id)).unwrap();
      toast.success("Product added to cart!");
    } catch (error: unknown) {
      const errorMsg =
        error instanceof Error ? error.message : "Failed to add product";

      toast.error(errorMsg);
    }
  };

  const handleQuantityChange = async (action: "increase" | "decrease") => {
    try {
      await dispatch(
        updateCartQuantity({
          productId: product._id,
          action,
        }),
      ).unwrap();
    } catch (error: unknown) {
      const errorMsg =
        error instanceof Error ? error.message : "Failed to update quantity";

      toast.error(errorMsg);
    }
  };

  if (quantity === 0) {
    return (
      <button
        type="button"
        disabled={!isCartReady || isLoading}
        onClick={(e) => {
          e.stopPropagation();
          handleAddToCart();
        }}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF593D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#e94730] hover:shadow-md active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span>+</span>
        Add to Cart
      </button>
    );
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex w-full items-center justify-between overflow-hidden rounded-xl border border-orange-200 bg-orange-50"
    >
      <button
        type="button"
        disabled={isLoading}
        onClick={() => handleQuantityChange("decrease")}
        className="flex h-10 w-12 items-center justify-center text-lg font-bold text-orange-100 bg-[#FF593D] transition-colors hover:bg-orange-100 hover:text-[#FF593D] active:bg-orange-200 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Decrease quantity"
      >
        −
      </button>

      <span className="min-w-8 text-center text-sm font-bold text-gray-800 tabular-nums">
        {quantity}
      </span>

      <button
        type="button"
        disabled={isLoading}
        onClick={() => handleQuantityChange("increase")}
        className="flex h-10 w-12 items-center justify-center text-lg font-bold text-orange-100 bg-[#FF593D] transition-colors hover:bg-orange-100 hover:text-[#FF593D] active:bg-orange-200 disabled:cursor-not-allowed disabled:opacity-40"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
