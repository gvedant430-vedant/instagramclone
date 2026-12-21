import Loader from "./Loader";

function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  loading = false,
  fullWidth = false,
  className = "",
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={[
        "ig-button",
        `ig-button-${variant}`,
        `ig-button-${size}`,
        fullWidth ? "ig-button-full" : "",
        className,
      ].filter(Boolean).join(" ")}
    >
      {loading && <Loader size={16} />}
      {children}
    </button>
  );
}

export default Button;