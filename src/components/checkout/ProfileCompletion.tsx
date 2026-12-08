import { getDeliveryProfileStatus } from "./ProfileUtils";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../../app/store";
const requiredFields = [
  { key: "address", label: "Delivery Address" },
  { key: "phone", label: "Phone Number" },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "pincode", label: "Pincode" },
] as const;

type User = NonNullable<RootState["auth"]["user"]>;

interface ProfileCompletionProps {
  user: User;
}
export default function ProfileCompletion({ user }: ProfileCompletionProps) {
  const navigate = useNavigate();

  const { completedFields, missingFields, percentage } =
    getDeliveryProfileStatus(user);

  return (
    <div className="mx-auto max-w-xl rounded-xl border border-orange-100 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900">
          Complete Your Profile
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Before placing your order, we need a few more delivery details.
        </p>
      </div>

      {/* Completion Percentage */}
      <div className="mb-5 rounded-lg bg-orange-50 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-gray-700">
            Profile Completion
          </span>

          <span className="text-lg font-bold text-[#FF593D]">
            {percentage}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-orange-100">
          <div
            className="h-full rounded-full bg-[#FF593D] transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="mt-2 text-xs text-gray-500">
          {completedFields.length} of {requiredFields.length} fields completed
        </p>
      </div>

      {/* Completed Fields */}
      <div className="mb-4">
        <h3 className="mb-2 text-sm font-semibold text-gray-800">
          Completed Information
        </h3>

        {completedFields.length > 0 ? (
          <div className="space-y-2">
            {completedFields.map((field) => (
              <div key={field.key} className="flex items-center gap-2 text-sm">
                <span className="text-green-600">✓</span>
                <span className="text-gray-700">{field.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">
            No delivery information added yet.
          </p>
        )}
      </div>

      {/* Missing Fields */}
      <div className="mb-5">
        <h3 className="mb-2 text-sm font-semibold text-gray-800">
          Missing Information
        </h3>

        <div className="space-y-2">
          {missingFields.map((field) => (
            <div key={field.key} className="flex items-center gap-2 text-sm">
              <span className="text-red-500">✕</span>
              <span className="text-gray-600">{field.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Redirect Button */}
      <button
        type="button"
        onClick={() => navigate("/profile")}
        className="w-full rounded-lg bg-[#FF593D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e94730] active:scale-[0.98]"
      >
        Complete Your Profile →
      </button>

      <p className="mt-3 text-center text-xs text-gray-400">
        Your cart items will remain saved.
      </p>
    </div>
  );
}
