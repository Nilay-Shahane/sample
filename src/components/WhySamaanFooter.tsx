import { motion } from "framer-motion";
import { Truck, Wallet, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: Truck,
    title: "Easy Delivery",
    description: "Your favourite products delivered to your doorstep.",
  },
  {
    icon: Wallet,
    title: "Cash on Delivery",
    description: "Pay when your order arrives. Simple and convenient.",
  },
  {
    icon: ShoppingBag,
    title: "Easy Shopping",
    description: "Discover everyday essentials all in one place.",
  },
];

export default function WhysamaanFooter() {
  return (
    <div className="w-full min-h-[300px] bg-gradient-to-bl from-[#FF593D]/20 via-white to-orange-100/70">
      {/* Why samaan */}
      <div className="px-3 py-2 sm:px-10 lg:px-16 ">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#FF593D]">
              The samaan Promise
            </p>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Why shop with samaan?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-500">
              Good finds, simple shopping, delivered right to your doorstep.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group flex flex-col items-center rounded-2xl px-6 py-8 text-center transition-all duration-300 hover:-translate-y-2 hover:bg-[#FFF8F6] divide-x divide-gray-200/50"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0ED]/100 text-[#FF593D] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#111827] px-3 pb-1 pt-10 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link
                to="/home"
                className="text-4xl font-extrabold tracking-tight"
              >
                samaan<span className="text-[#FF593D]">.</span>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
                Everything you need, all in one place. Discover products you'll
                love with samaan.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                <Wallet size={17} className="text-[#FF765E]" />
                <span className="text-xs font-semibold text-gray-200">
                  Cash on Delivery Available
                </span>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="mb-5 text-sm font-bold text-white">Explore</h3>

              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <Link to="/home" className="transition hover:text-[#FF765E]">
                  Home
                </Link>
                <Link to="/shop" className="transition hover:text-[#FF765E]">
                  Shop
                </Link>
                <Link to="/shop" className="transition hover:text-[#FF765E]">
                  Categories
                </Link>
              </div>
            </div>

            {/* Account */}
            <div>
              <h3 className="mb-5 text-sm font-bold text-white">
                Your Account
              </h3>

              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <Link to="/login" className="transition hover:text-[#FF765E]">
                  Sign In
                </Link>
                <Link to="/signup" className="transition hover:text-[#FF765E]">
                  Create Account
                </Link>
                <Link to="/profile" className="transition hover:text-[#FF765E]">
                  My Profile
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-1 border-t border-white/10 pt-1 sm:flex-row">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} samaan. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
