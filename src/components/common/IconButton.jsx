function IconButton({
  children,
  label,
  size = 24,
  active = false,
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      {...props}
      type="button"
      aria-label={label}
      disabled={disabled}
      className={[
        "ig-icon-button",
        active ? "ig-icon-button-active" : "",
        className,
      ].filter(Boolean).join(" ")}
      style={{ fontSize: size }}
    >
      {children}
    </button>
  );
}

export default IconButton;