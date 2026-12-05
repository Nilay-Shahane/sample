
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  image: string;
  description: string;
  isTrending: boolean;
}

export default function TrendingProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrendingProducts = async () => {
      try {
        const response = await fetch("http://localhost:4000/trending");

        if (!response.ok) {
          throw new Error("Failed to fetch trending products");
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingProducts();
  }, []);

  if (loading) {
    return (
      <section className="w-full py-16 text-center">
        <p className="text-gray-500">Loading trending products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="w-full py-16 text-center">
        <p className="text-red-500">{error}</p>
      </section>
    );
  }

  if (!products.length) return null;

  // Duplicate products for seamless marquee
  const marqueeProducts = [...products, ...products];

  return (
    <section className="w-full overflow-hidden bg-white py-16">

      {/* Heading */}
      <div className="mb-10 flex items-end justify-between px-6 sm:px-10 lg:px-16">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#FF593D]">
            What's Popular
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Trending Right Now<span className="text-[#FF593D]">.</span>
          </h2>

          <p className="mt-2 text-gray-500">
            The products everyone's talking about.
          </p>
        </div>

        <Link
          to="/shop"
          className="hidden items-center gap-2 text-sm font-bold text-[#FF593D] transition hover:gap-3 sm:flex"
        >
          View All <ArrowUpRight size={18} />
        </Link>
      </div>

      {/* Marquee */}
      <div className="group relative w-full overflow-hidden">

        <motion.div
          className="flex w-max gap-6 px-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {marqueeProducts.map((product, index) => (
            <div
              key={`${product.id}-${index}`}
              className="w-[260px] shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:w-[290px]"
            >
              {/* Product Image */}
              <div className="relative h-[230px] overflow-hidden bg-[#F7F7F7] p-5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain transition-transform duration-500 hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#FFF0ED] px-3 py-1 text-xs font-bold text-[#FF593D]">
                  Trending
                </span>
              </div>

              {/* Product Details */}
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  {product.category}
                </p>

                <h3 className="mt-2 truncate text-base font-bold text-gray-900">
                  {product.name}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="text-lg font-extrabold text-gray-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="ml-1 text-xs text-gray-400 line-through">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-sm font-semibold text-gray-700">
                    <Star size={15} className="fill-yellow-400 text-yellow-400" />
                    {product.rating}
                  </div>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  className="mt-5 flex w-full items-center justify-center rounded-xl bg-[#FF593D] py-3 text-sm font-bold text-white transition hover:bg-[#ed4930]"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
