import { Eye, EyeOff, Lock } from "lucide-react";

interface PasswordInputProps {
  label: string;
  value: string;
  placeholder: string;
  error?: string;
  showPassword: boolean;
  onChange: (value: string) => void;
  onToggle: () => void;
}

export default function PasswordInput({
  label,
  value,
  placeholder,
  error,
  showPassword,
  onChange,
  onToggle,
}: PasswordInputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      <div className="relative">
        <Lock
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="mt-2 w-full rounded-lg border border-gray-300 py-2 pl-10 pr-11 outline-none transition focus:border-[#FF593D] focus:ring-2 focus:ring-[#FF593D]/15"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FF593D]"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
