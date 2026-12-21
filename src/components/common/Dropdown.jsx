import { useEffect, useId, useRef, useState } from "react";

function Dropdown({
  trigger,
  label = "Options",
  items = [],
  align = "right",
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const contentId = useId();

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (!dropdownRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div className="ig-dropdown" ref={dropdownRef}>
      <button
        ref={triggerRef}
        type="button"
        className="ig-dropdown-trigger"
        aria-label={label}
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((current) => !current)}
      >
        {trigger}
      </button>

      {open && (
        <div
          id={contentId}
          className={`ig-dropdown-content ig-dropdown-${align}`}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              className={`ig-dropdown-item ${item.danger ? "ig-danger-text" : ""}`}
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
                item.onClick?.();
              }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;