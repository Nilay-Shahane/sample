import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-full bg-[#FAFAF9] px-5 py-7 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <span className="rounded-full bg-orange-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FF593D]">
          Contact Us
        </span>

        <h1 className="mt-4 text-2xl font-extrabold text-gray-900">
          Get in touch<span className="text-[#FF593D]">.</span>
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Have questions or need assistance? We're always happy to help.
        </p>

        <div className="mt-7 space-y-3">
          {/* Email */}
          <a
            href="mailto:support@samaan.com"
            className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 transition hover:border-orange-200 hover:shadow-md"
          >
            <div className="rounded-lg bg-orange-50 p-2.5 text-[#FF593D]">
              <Mail size={19} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Email Us</h2>
              <p className="mt-0.5 text-xs text-gray-500">support@samaan.com</p>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+910000000000"
            className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 transition hover:border-orange-200 hover:shadow-md"
          >
            <div className="rounded-lg bg-orange-50 p-2.5 text-[#FF593D]">
              <Phone size={19} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Call Us</h2>
              <p className="mt-0.5 text-xs text-gray-500">+91 XXXXX XXXXX</p>
            </div>
          </a>

          {/* Location */}
          <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4">
            <div className="rounded-lg bg-orange-50 p-2.5 text-[#FF593D]">
              <MapPin size={19} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-900">Our Location</h2>
              <p className="mt-0.5 text-xs text-gray-500">India</p>
            </div>
          </div>

          <p className="mt-7 text-center text-[10px] font-semibold tracking-widest text-gray-400">
            GOOD FINDS. BETTER EVERYDAY. — SAMAAN
          </p>
        </div>
      </div>
    </div>
  );
}
