import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiX,
} from "react-icons/fi";

function Toast({
  open,
  message,
  type = "success",
  duration = 3000,
  onClose,
}) {
  useEffect(() => {
    if (!open || duration <= 0) return;

    const timer = setTimeout(() => {
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [open, duration, onClose, message]);

  if (!open) return null;

  const icons = {
    success: <FiCheckCircle />,
    error: <FiAlertCircle />,
    info: <FiInfo />,
  };

  return createPortal(
    <div
      className={`ig-toast ig-toast-${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <span className="ig-toast-icon" aria-hidden="true">
        {icons[type] || icons.info}
      </span>

      <span>{message}</span>

      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onClose}
      >
        <FiX />
      </button>
    </div>,
    document.body
  );
}

export default Toast;