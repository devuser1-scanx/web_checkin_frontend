type ButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  onClick?: () => void;
};

export default function Button({
  children,
  type = "button",
  disabled = false,
  variant = "primary",
  onClick,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-scanx-gold text-white hover:bg-scanx-goldDark disabled:bg-gray-300",
    secondary:
      "bg-white text-scanx-dark border border-scanx-border hover:bg-gray-50 disabled:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-300",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-md px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed ${styles[variant]}`}
    >
      {children}
    </button>
  );
}