type BtnVariant = "primary" | "secondary" | "ghost" | "white";
type BtnSize = "sm" | "md" | "lg";

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  size?: BtnSize;
}

const variantClasses: Record<BtnVariant, string> = {
  primary: "bg-red-600 text-white hover:bg-red-700",
  secondary: "bg-neutral-800 text-white hover:bg-neutral-700",
  ghost:
    "bg-transparent text-white border border-neutral-600 hover:bg-neutral-900",
  white: "bg-white text-black hover:bg-neutral-200",
};

const sizeClasses: Record<BtnSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

export const Button = ({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...rest
}: BtnProps) => {
  return (
    <div className="buttonGroup">
      <button
        className={`inline-flex items-center gap-2 rounded-md font-medium cursor-pointer transition-colors ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...rest}
      >
        {children}
      </button>
    </div>
  );
};
