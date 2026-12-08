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
    <div className="relative w-full overflow-hidden bg-white">
      {/* Desktop Background Image */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          backgroundImage: "url('/bg1.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "100% 100%",
        }}
      />

      {/* Hero Container */}
      <div
        className="
        relative mx-auto flex w-full max-w-[1600px]
        min-h-0 items-center
        px-5 py-12
        sm:px-12 sm:py-16
        lg:min-h-[520px] lg:px-16 lg:py-0
      "
      >
        {/* Hero Content */}
        <div
          className="
          relative z-10 w-full max-w-[570px]
          py-2
          sm:py-0
          lg:py-16
        "
        >
          {/* Badge */}
          <div
            className="
            mb-5 inline-flex items-center gap-2
            rounded-full bg-[#FFF0ED]
            px-4 py-2.5
          "
          >
            <Sparkles
              size={18}
              className="shrink-0 fill-[#FF593D] text-[#FF593D]"
            />

            <span className="text-sm font-semibold text-gray-900">
              Your Everyday Store
            </span>
          </div>

          {/* Heading */}
          <h1
            className="
            text-2xl font-extrabold
            leading-[1.12] tracking-tight
            text-[#111827]
            min-[375px]:text-4xl
            sm:text-5xl
            lg:text-[54px]
          "
          >
            Find, Shop, and Get
            <br />
            Your{" "}
            <span className="relative inline-block text-[#FF593D]">
              samaan.
              <span
                className="
                absolute -bottom-2 left-0
                h-1.5 w-full rounded-full
                bg-[#FFD447]
              "
              />
            </span>
          </h1>

          {/* Description */}
          <p
            className="
            mt-5 max-w-[540px]
            text-sm leading-relaxed
            text-gray-600
            min-[375px]:text-base
            sm:text-lg
          "
          >
            From gadgets to fashion, home essentials to more — all your everyday
            needs in one place.
          </p>

          {/* CTA Buttons */}
          <div
            className="
            mt-8 flex flex-col gap-3
            sm:flex-row sm:flex-wrap sm:items-center sm:gap-4
          "
          >
            <Link
              to="/home"
              className="
                group inline-flex w-full items-center
                justify-center gap-3
                rounded-xl bg-[#FF593D]
                px-7 py-4
                text-base font-bold text-white
                shadow-sm
                transition-all duration-200
                hover:-translate-y-1
                hover:bg-[#ed4930]
                hover:shadow-lg
                sm:w-auto
              "
            >
              Shop Now
              <ArrowRight
                size={20}
                className="
                  shrink-0 transition-transform
                  group-hover:translate-x-1
                "
              />
            </Link>

            <a
              href="#categories"
              className="
                inline-flex w-full items-center
                justify-center
                rounded-xl border border-gray-300
                bg-white/90
                px-7 py-4
                text-base font-bold text-gray-900
                transition-all duration-200
                hover:border-gray-500
                hover:bg-gray-50
                sm:w-auto
              "
            >
              Explore Categories
            </a>
          </div>

          {/* Store Benefits */}
          <div
            className="
            mt-8 flex flex-wrap items-center
            gap-x-4 gap-y-3
            sm:gap-x-5 sm:gap-y-2
          "
          >
            <div className="flex shrink-0 items-center gap-1">
              <Truck size={21} strokeWidth={1.9} className="shrink-0" />

              <span className="text-xs font-medium text-gray-800 sm:text-sm">
                Fast Delivery
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <ShieldCheck size={21} strokeWidth={1.9} className="shrink-0" />

              <span className="text-xs font-medium text-gray-800 sm:text-sm">
                Secure Shopping
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <RefreshCw size={21} strokeWidth={1.9} className="shrink-0" />

              <span className="text-xs font-medium text-gray-800 sm:text-sm">
                Easy Returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
