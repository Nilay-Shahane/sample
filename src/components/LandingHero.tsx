
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

export default function LandingHero() {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div
        className="relative mx-auto flex min-h-[520px] max-w-[1600px] items-center px-8 sm:px-12 lg:px-16"
        style={{
          backgroundImage: "url('./public/bg1.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "100% 100%",
        }}
      >
        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-[570px] py-16">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#FFF0ED] px-5 py-2.5">
            <Sparkles
              size={18}
              className="fill-[#FF593D] text-[#FF593D]"
            />
            <span className="text-sm font-semibold text-gray-900">
              Your Everyday Store
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#111827] sm:text-5xl lg:text-[54px]">
            Find, Shop, and Get
            <br />
            Your{" "}
            <span className="relative inline-block text-[#FF593D]">
              Samaan.
              <span className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-[#FFD447]" />
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[540px] text-base leading-relaxed text-gray-600 sm:text-lg">
            From gadgets to fashion, home essentials to more —
            all your everyday needs in one place.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#FF593D] px-7 py-4 text-base font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#ed4930] hover:shadow-lg"
            >
              Shop Now
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <a
              href="#categories"
              className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white/90 px-7 py-4 text-base font-bold text-gray-900 transition-all duration-200 hover:border-gray-500 hover:bg-gray-50"
            >
              Explore Categories
            </a>
          </div>

          {/* Store Benefits */}
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2.5">
              <Truck size={23} strokeWidth={1.9} />
              <span className="text-sm font-medium text-gray-800">
                Fast Delivery
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <ShieldCheck size={23} strokeWidth={1.9} />
              <span className="text-sm font-medium text-gray-800">
                Secure Shopping
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <RefreshCw size={22} strokeWidth={1.9} />
              <span className="text-sm font-medium text-gray-800">
                Easy Returns
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
