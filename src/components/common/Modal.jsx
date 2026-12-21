import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import IconButton from "./IconButton";

function Modal({
  open,
  onClose,
  title = "Dialog",
  children,
  size = "md",
  className = "",
  closeOnBackdrop = true,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return createPortal(
    <dialog
      ref={dialogRef}
      className={`ig-modal ig-modal-${size} ${className}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (
          closeOnBackdrop &&
          event.target === event.currentTarget
        ) {
          const rect = event.currentTarget.getBoundingClientRect();

          const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

          if (outside) onClose?.();
        }
      }}
    >
      <header className="ig-modal-header">
        <h2 id={titleId}>{title}</h2>

        <IconButton label="Close dialog" onClick={onClose}>
          <FiX />
        </IconButton>
      </header>

      <div className="ig-modal-body">
        {children}
      </div>
    </dialog>,
    document.body
  );
}

export default Modal;