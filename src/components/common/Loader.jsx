function Loader({
  size = 24,
  label = "Loading",
}) {
  return (
    <span
      role="status"
      className="ig-loader"
      style={{ width: size, height: size }}
    >
      <span className="visually-hidden">
        {label}
      </span>
    </span>
  );
}

export default Loader;