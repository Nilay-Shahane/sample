import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UserRound, MapPin, Save } from "lucide-react";
import { toast } from "react-hot-toast";
import type { RootState, AppDispatch } from "../app/store";
import { updateProfile } from "../features/authSlice";

export default function Profile() {
  const dispatch = useDispatch<AppDispatch>();

  const { user, status, error } = useSelector((state: RootState) => state.auth);

  const [formData, setFormData] = useState(() => ({
    name: user?.name ?? "",
    email: user?.email ?? "",
    address: user?.address ?? "",
    phone: user?.phone ?? "",
    city: user?.city ?? "",
    state: user?.state ?? "",
    pincode: user?.pincode ?? "",
  }));

  if (!user) return <p>Please login first.</p>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await dispatch(updateProfile(formData)).unwrap();
      toast.success("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Logout failed");
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-[#FF593D] focus:ring-2 focus:ring-orange-100";

  const labelClass = "mb-1 block text-xs font-semibold text-gray-600";

  return (
    <div className="mx-auto w-full max-w-4xl px-3 py-5 sm:px-5">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your personal and delivery information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
      >
        {/* Personal Information */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <UserRound size={19} className="text-[#FF593D]" />
            <h2 className="text-base font-semibold text-gray-900">
              Personal Information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="Your full name"
                required
              />
            </div>

            <div>
              <label className={labelClass}>Email Address</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="Your email"
                required
              />
            </div>
          </div>
        </section>

        <div className="border-t border-gray-100" />

        {/* Delivery Information */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <MapPin size={19} className="text-[#FF593D]" />
            <h2 className="text-base font-semibold text-gray-900">
              Delivery Information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Phone */}
            <div>
              <label className={labelClass}>Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                placeholder="10-digit mobile number"
                maxLength={10}
                required
              />
            </div>

            {/* Address */}
            <div>
              <label className={labelClass}>Street Address</label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={inputClass}
                placeholder="House no., street, area"
                required
              />
            </div>

            {/* City */}
            <div>
              <label className={labelClass}>City</label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter city"
                required
              />
            </div>

            {/* State */}
            <div>
              <label className={labelClass}>State</label>
              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter state"
                required
              />
            </div>

            {/* Pincode */}
            <div>
              <label className={labelClass}>Pincode</label>
              <input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                className={inputClass}
                placeholder="6-digit pincode"
                maxLength={6}
                required
              />
            </div>
          </div>
        </section>

        {/* Feedback */}
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Save */}
        <div className="flex justify-end border-t border-gray-100 pt-3">
          <button
            type="submit"
            disabled={status === "loading"}
            className="flex items-center gap-2 rounded-lg bg-[#FF593D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e94b32] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={16} />
            {status === "loading" ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
