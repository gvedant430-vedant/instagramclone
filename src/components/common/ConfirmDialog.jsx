import Modal from "./Modal";
import Button from "./Button";

function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "Do you want to continue?",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = false,
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={loading ? undefined : onClose}
      title={title}
      size="sm"
      closeOnBackdrop={!loading}
    >
      <div className="ig-confirm-dialog">
        <p className="text-secondary">
          {message}
        </p>

        <Button
          variant={danger ? "danger" : "primary"}
          fullWidth
          loading={loading}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>

        <Button
          variant="secondary"
          fullWidth
          disabled={loading}
          onClick={onClose}
        >
          {cancelLabel}
        </Button>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;