import type { LucideIcon } from "lucide-react";

interface SignupInputProps {
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  type?: string;
  icon: LucideIcon;
  onChange: (value: string) => void;
}

export default function SignupInput({
  label,
  value,
  placeholder,
  error,
  type = "text",
  icon: Icon,
  onChange,
}: SignupInputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      <div className="relative">
        <Icon
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="mt-2 w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 outline-none transition focus:border-[#FF593D] focus:ring-2 focus:ring-[#FF593D]/15"
        />
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
