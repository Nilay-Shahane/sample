import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { useNavigate } from "react-router-dom";

import ProfileCompletion from "../components/checkout/ProfileCompletion";
import { getDeliveryProfileStatus } from "../components/checkout/ProfileUtils";

export default function Checkout() {
  const navigate = useNavigate();

  const { user } = useSelector((state: RootState) => state.auth);
  const { cart } = useSelector((state: RootState) => state.cart);

  if (!user || !cart) {
    return <p>Loading checkout...</p>;
  }

  // Check profile completeness
  const profileStatus = getDeliveryProfileStatus(user);

  // Show profile completion if any delivery field is missing
  if (!profileStatus.isComplete) {
    return (
      <div className="mx-auto w-full max-w-6xl px-3 py-8 sm:px-5">
        <ProfileCompletion user={user} />
      </div>
    );
  }

  const totalItems = cart.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const totalPrice = cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <div className="mx-auto w-full max-w-6xl px-3 py-5 sm:px-5">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
        <p className="mt-1 text-sm text-gray-500">
          Review your details and complete your order.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_320px]">
        {/* Delivery Information */}
        <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900">
              Delivery Information
            </h2>

            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="text-xs font-semibold text-[#FF593D] hover:underline"
            >
              Edit Details
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-gray-500">Full Name</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {user.name}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">Email Address</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">Phone Number</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {user.phone}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                Delivery Address
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {user.address}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                City, State - Pincode
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {user.city}, {user.state} - {user.pincode}
              </p>
            </div>
          </div>
        </section>

        {/* Order Summary */}
        <section className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-base font-bold text-gray-900">
            Order Summary
          </h2>

          <div className="max-h-72 space-y-3 overflow-y-auto">
            {cart.items.map((item) => (
              <div key={item.product._id} className="flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#FFFAF7]">
                  <img
                    src={item.product.image || "/placeholder.png"}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-semibold text-gray-800">
                    {item.product.name}
                  </p>

                  <p className="mt-0.5 text-xs text-gray-500">
                    Qty: {item.quantity} × ₹
                    {item.product.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <p className="shrink-0 text-sm font-semibold text-gray-800">
                  ₹
                  {(item.product.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t border-gray-100 pt-3">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Total Items</span>
              <span className="font-medium text-gray-800">{totalItems}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-500">
              <span>Delivery Charges</span>
              <span className="font-medium text-green-600">Free</span>
            </div>

            <div className="flex justify-between border-t border-dashed border-gray-200 pt-3">
              <span className="font-semibold text-gray-800">Total Amount</span>

              <span className="text-lg font-bold text-[#FF593D]">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Payment Method */}
      <section className="mt-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-base font-bold text-gray-900">
          Payment Method
        </h2>

        <div className="flex items-center gap-3 rounded-lg border border-orange-200 bg-orange-50 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#FF593D]">
            <span className="text-lg">₹</span>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Cash on Delivery
            </p>
            <p className="text-xs text-gray-500">
              Pay when your order arrives.
            </p>
          </div>

          <div className="ml-auto flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FF593D]">
            <div className="h-2.5 w-2.5 rounded-full bg-[#FF593D]" />
          </div>
        </div>
      </section>

      {/* Place Order */}
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => navigate("/order-success")}
          className="w-full rounded-lg bg-[#FF593D] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e94730] active:scale-[0.98] sm:w-auto"
        >
          Place Order · ₹{totalPrice.toLocaleString("en-IN")}
        </button>
      </div>
    </div>
  );
}
