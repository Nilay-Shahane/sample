import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../app/store";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../app/store";
import { clearCart } from "../features/cartSlice";

import {
  Check,
  Truck,
  MapPin,
  ShoppingBag,
  ArrowRight,
  Wallet,
} from "lucide-react";

const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.cos((i * Math.PI * 2) / 12) * 85,
  y: Math.sin((i * Math.PI * 2) / 12) * 85,
}));

export default function OrderSuccess() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleContinueShopping = async () => {
    try {
      await dispatch(clearCart()).unwrap();

      navigate("/home");
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  const { user } = useSelector((state: RootState) => state.auth);
  const { cart } = useSelector((state: RootState) => state.cart);

  if (!user || !cart) {
    return <p>Loading order details...</p>;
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
    <div className="mx-auto flex min-h-[80vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-8">
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 12,
          delay: 0.1,
        }}
        className="relative mb-5 flex h-24 w-24 items-center justify-center"
      >
        {/* Animated particles */}
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0.5],
              x: particle.x,
              y: particle.y,
            }}
            transition={{
              duration: 1.2,
              delay: 0.35,
              ease: "easeOut",
            }}
            className="absolute h-2 w-2 rounded-full bg-[#FF593D]"
          />
        ))}

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <motion.div
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Check size={42} strokeWidth={3} className="text-green-600" />
          </motion.div>
        </div>
      </motion.div>

      {/* Success Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mb-6 text-center"
      >
        <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
          Order placed successfully!
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Thank you for shopping with Samaan. Your order is being prepared.
        </p>
      </motion.div>

      {/* Delivery Animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="mb-5 w-full overflow-hidden rounded-xl border border-orange-100 bg-[#FFFAF7] p-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-gray-800">
              Your order is on its way!
            </p>
            <p className="mt-1 text-xs text-gray-500">
              We're getting your items ready for delivery.
            </p>
          </div>

          <motion.div
            animate={{ x: [0, 8, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="rounded-full bg-orange-100 p-3"
          >
            <Truck size={28} className="text-[#FF593D]" />
          </motion.div>
        </div>

        {/* Progress indicator */}
        <div className="mt-5 flex items-center gap-2">
          <div className="h-2 flex-1 rounded-full bg-[#FF593D]" />
          <div className="h-2 flex-1 rounded-full bg-orange-200" />
          <div className="h-2 flex-1 rounded-full bg-orange-100" />
        </div>

        <div className="mt-2 flex justify-between text-[10px] text-gray-500">
          <span className="font-semibold text-[#FF593D]">Confirmed</span>
          <span>Preparing</span>
          <span>Delivered</span>
        </div>
      </motion.div>

      {/* Order Details */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        className="w-full rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
      >
        {/* Delivery Address */}
        <div className="flex items-start gap-3 border-b border-gray-100 pb-4">
          <div className="rounded-lg bg-orange-50 p-2">
            <MapPin size={19} className="text-[#FF593D]" />
          </div>

          <div className="flex-1">
            <h2 className="text-sm font-bold text-gray-800">Delivering to</h2>

            <p className="mt-1 text-sm font-semibold text-gray-700">
              {user.name}
            </p>

            <p className="mt-0.5 text-sm text-gray-500">{user.address}</p>

            <p className="mt-1 text-xs text-gray-400">{user.email}</p>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="py-4">
          <h2 className="mb-3 text-sm font-bold text-gray-800">
            Order Summary ({totalItems} items)
          </h2>

          <div className="space-y-3">
            {cart.items.map((item) => (
              <div key={item.product._id} className="flex items-center gap-3">
                <img
                  src={item.product.image || "/placeholder.png"}
                  alt={item.product.name}
                  className="h-12 w-12 rounded-lg bg-orange-50 object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-semibold text-gray-800">
                    {item.product.name}
                  </p>

                  <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                </div>

                <p className="text-sm font-semibold text-gray-800">
                  ₹
                  {(item.product.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Payment */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <div className="flex items-center gap-2">
            <Wallet size={18} className="text-[#FF593D]" />
            <div>
              <p className="text-sm font-semibold text-gray-800">
                Cash on Delivery
              </p>
              <p className="text-xs text-gray-400">Pay when delivered</p>
            </div>
          </div>

          <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
            Confirmed
          </span>
        </div>

        {/* Total */}
        <div className="mt-4 flex items-center justify-between rounded-lg bg-[#FFF5F0] p-3">
          <span className="text-sm font-semibold text-gray-700">
            Total Amount
          </span>

          <span className="text-xl font-extrabold text-[#FF593D]">
            ₹{totalPrice.toLocaleString("en-IN")}
          </span>
        </div>
      </motion.div>

      {/* Continue Shopping */}
      <motion.button
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleContinueShopping}
        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#FF593D] px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-100 transition hover:bg-[#e94730]"
      >
        <ShoppingBag size={17} />
        Continue Shopping
        <ArrowRight size={16} />
      </motion.button>

      <p className="mt-3 text-xs text-gray-400">
        Thank you for choosing Samaan ❤️
      </p>
    </div>
  );
}
