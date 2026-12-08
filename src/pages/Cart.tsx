import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";

import {
  updateCartQuantity,
  removeFromCart,
  clearCart,
} from "../features/cartSlice";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ShoppingBag, Trash2, ArrowRight, Minus, Plus } from "lucide-react";

export default function Cart() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { cart, status, error } = useSelector((state: RootState) => state.cart);

  const isLoading = status === "loading";

  const handleQuantityChange = async (
    productId: string,
    action: "increase" | "decrease",
  ) => {
    try {
      await dispatch(updateCartQuantity({ productId, action })).unwrap();
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update quantity",
      );
    }
  };

  const handleRemove = async (productId: string) => {
    try {
      await dispatch(removeFromCart(productId)).unwrap();
      toast.success("Product removed from cart");
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Failed to remove product",
      );
    }
  };

  const handleClearCart = async () => {
    try {
      await dispatch(clearCart()).unwrap();
      toast.success("Cart cleared successfully");
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Failed to clear cart",
      );
    }
  };

  if (status === "loading") {
    return <p>Loading cart...</p>;
  }

  if (status === "failed") {
    return <p>Failed to load cart. {error}</p>;
  }

  if (!cart || cart.items.length === 0) {
    return <p>Your cart is empty.</p>;
  }

  const totalItems = cart.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const totalPrice = cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  if (cart.items.length === 0) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center text-center">
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
          <ShoppingBag size={28} className="text-[#FF593D]" />
        </div>

        <h1 className="text-xl font-bold text-gray-800">Your cart is empty</h1>
        <p className="mt-1 text-sm text-gray-500">
          Looks like you haven't added anything yet.
        </p>

        <button
          onClick={() => navigate("/home")}
          className="mt-4 rounded-lg bg-[#FF593D] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#e94730]"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-5">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Shopping Cart
          </h1>
          <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <button
          onClick={handleClearCart}
          disabled={isLoading}
          className="flex items-center gap-1.5 text-xs font-medium text-red-500 transition hover:text-red-700 disabled:opacity-50"
        >
          <Trash2 size={14} />
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_300px]">
        {/* Cart Items */}
        <section className="space-y-2.5">
          {cart.items.map((item) => (
            <div
              key={item.product._id}
              className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm sm:gap-4"
            >
              {/* Product Image */}
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[#FFFAF7] sm:h-28 sm:w-28">
                <img
                  src={item.product.image || "/placeholder.png"}
                  alt={item.product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <h2 className="line-clamp-1 text-sm font-semibold text-gray-800 sm:text-base">
                    {item.product.name}
                  </h2>

                  <p className="mt-1 text-sm font-bold text-gray-900">
                    ₹{item.product.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Quantity */}
                  <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
                    <button
                      disabled={isLoading}
                      onClick={() =>
                        handleQuantityChange(item.product._id, "decrease")
                      }
                      className="px-2.5 py-1.5 text-gray-600 transition hover:bg-orange-50 hover:text-[#FF593D] disabled:opacity-40"
                    >
                      <Minus size={13} />
                    </button>

                    <span className="min-w-7 text-center text-xs font-semibold text-gray-800">
                      {item.quantity}
                    </span>

                    <button
                      disabled={isLoading}
                      onClick={() =>
                        handleQuantityChange(item.product._id, "increase")
                      }
                      className="px-2.5 py-1.5 text-gray-600 transition hover:bg-orange-50 hover:text-[#FF593D] disabled:opacity-40"
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  {/* Subtotal and Remove */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-800">
                      ₹
                      {(item.product.price * item.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </span>

                    <button
                      disabled={isLoading}
                      onClick={() => handleRemove(item.product._id)}
                      className="text-gray-400 transition hover:text-red-500 disabled:opacity-40"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Order Summary */}
        <aside className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm lg:sticky lg:top-5">
          <h2 className="text-base font-bold text-gray-900">Order Summary</h2>

          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal ({totalItems} items)</span>
              <span className="font-medium text-gray-800">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex justify-between text-gray-500">
              <span>Delivery</span>
              <span className="font-medium text-green-600">Free</span>
            </div>

            <div className="border-t border-dashed border-gray-200 pt-3">
              <div className="flex justify-between">
                <span className="font-semibold text-gray-800">
                  Total Amount
                </span>
                <span className="text-lg font-bold text-[#FF593D]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <button
            disabled={isLoading}
            onClick={() => navigate("/checkout")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF593D] px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e94730] active:scale-[0.98] disabled:opacity-50"
          >
            Proceed to Checkout
            <ArrowRight size={16} />
          </button>

          <p className="mt-2 text-center text-[11px] text-gray-400">
            Cash on Delivery available
          </p>
        </aside>
      </div>
    </div>
  );
}
