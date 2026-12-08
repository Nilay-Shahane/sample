import type { RootState } from "../../app/store";

type User = NonNullable<RootState["auth"]["user"]>;

const requiredFields = [
  { key: "address", label: "Delivery Address" },
  { key: "phone", label: "Phone Number" },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
  { key: "pincode", label: "Pincode" },
] as const;

export function getDeliveryProfileStatus(user: User) {
  const completedFields = requiredFields.filter(({ key }) =>
    Boolean(user[key]?.trim()),
  );

  const missingFields = requiredFields.filter(({ key }) => !user[key]?.trim());

  const percentage = Math.round(
    (completedFields.length / requiredFields.length) * 100,
  );

  return {
    completedFields,
    missingFields,
    percentage,
    isComplete: missingFields.length === 0,
  };
}
