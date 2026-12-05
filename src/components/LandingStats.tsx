
import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { Package, LayoutGrid, Clock } from "lucide-react";

interface StatItemProps {
  value: number;
  suffix?: string;
  label: string;
  icon: React.ElementType;
}

function StatItem({ value, suffix = "+", label, icon: Icon }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const count = useMotionValue(1);

  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("en-IN"),
  );

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 1.8,
        ease: "easeOut",
      });

      return controls.stop;
    }
  }, [isInView, count, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="flex flex-col items-center gap-0 px-0 py-1 text-center"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#FF765E]">
        <Icon size={23} strokeWidth={1.8} />
      </div>

      <div className="flex items-center text-4xl font-extrabold tracking-tight text-white">
        <motion.span>{rounded}</motion.span>
        <span className="text-[#FF765E]">{suffix}</span>
      </div>

      <p className="text-sm font-medium text-gray-300">
        {label}
      </p>
    </motion.div>
  );
}

export default function LandingStats() {
  return (
    <section className="w-full py-5">

      <div className="relative overflow-hidden bg-[#111827] px-5 py-8 shadow-xl sm:px-10">
        {/* Decorative background accents */}
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#FF593D]/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

        {/* Content */}
        <div className="relative z-10">

          <div className="mb-6 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF765E]">
              Samaan at a glance
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Shopping made better.
            </h2>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 divide-x divide-white/15">

            <StatItem
              value={100}
              suffix="+"
              label="Products"
              icon={Package}
            />

            <StatItem
              value={8}
              suffix="+"
              label="Categories"
              icon={LayoutGrid}
            />

            <StatItem
              value={24}
              suffix="/7"
              label="Shopping"
              icon={Clock}
            />

          </div>
        </div>
      </div>
    </section>
  );
}
