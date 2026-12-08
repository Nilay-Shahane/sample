import { ShoppingBag, Heart, ShieldCheck, Truck } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-full bg-[#FAFAF9] px-5 py-7 sm:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-7 text-center">
          <span className="rounded-full bg-orange-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FF593D]">
            About Us
          </span>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-gray-900">
            Welcome to <span className="text-[#FF593D]">samaan</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Making everyday shopping simple, convenient, and accessible.
            Discover products you'll love, all in one place.
          </p>
        </div>

        {/* About Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#FF593D]">
            <ShoppingBag size={22} />
          </div>

          <h2 className="mt-4 text-xl font-bold text-gray-900">
            Shopping made better.
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            Samaan is built around a simple idea: shopping should be effortless.
            We bring together everyday essentials and interesting finds to make
            discovering products easier.
          </p>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            Whether you're browsing for something useful or looking for
            something new, we're here to make your shopping experience smooth
            and enjoyable.
          </p>
        </div>

        {/* Features */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: Heart,
              title: "Made for You",
              description:
                "A simple shopping experience focused on your needs.",
            },
            {
              icon: ShieldCheck,
              title: "Easy Payments",
              description: "Enjoy the convenience of Cash on Delivery.",
            },
            {
              icon: Truck,
              title: "At Your Doorstep",
              description: "Get your favourite finds delivered to you.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-gray-100 bg-white p-4 transition hover:-translate-y-1 hover:shadow-md"
              >
                <Icon size={21} className="text-[#FF593D]" />

                <h3 className="mt-3 text-sm font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs leading-5 text-gray-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
