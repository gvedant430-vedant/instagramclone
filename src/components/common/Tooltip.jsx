import { useId } from "react";

function Tooltip({
  children,
  text,
  position = "top",
}) {
  const tooltipId = useId();

  return (
    <span className="ig-tooltip-wrapper">
      <span
        className="ig-tooltip-trigger"
        tabIndex={0}
        aria-describedby={tooltipId}
      >
        {children}
      </span>

      <span
        id={tooltipId}
        role="tooltip"
        className={`ig-tooltip ig-tooltip-${position}`}
      >
        {text}
      </span>
    </span>
  );
}

export default Tooltip;