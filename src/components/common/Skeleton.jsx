function Skeleton({
  width = "100%",
  height = 16,
  circle = false,
  className = "",
}) {
  return (
    <div
      aria-hidden="true"
      className={`ig-skeleton ${circle ? "ig-skeleton-circle" : ""} ${className}`}
      style={{ width, height }}
    />
  );
}

export default Skeleton;