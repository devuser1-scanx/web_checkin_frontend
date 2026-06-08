import { useState } from "react";

type InputProps = {
  label: string;
  type?: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  onChange: (value: string) => void;
};

export default function Input({
  label,
  type = "text",
  value,
  placeholder,
  required = false,
  onChange,
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-medium text-scanx-dark">
        {label}
      </label>

      <div className="relative">
        <input
          type={inputType}
          value={value}
          required={required}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full rounded-md border border-scanx-border bg-white px-4 py-3 text-sm text-scanx-dark outline-none transition focus:border-scanx-gold ${
            isPassword ? "pr-12" : ""
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-scanx-gold hover:text-scanx-goldDark"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}