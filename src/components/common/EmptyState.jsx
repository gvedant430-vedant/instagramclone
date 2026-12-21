import { FiCamera } from "react-icons/fi";
import Button from "./Button";

function EmptyState({
  icon,
  title = "No content yet",
  description,
  actionLabel,
  onAction,
}) {
  return (
    <section className="ig-empty-state">
      <div className="ig-empty-icon" aria-hidden="true">
        {icon || <FiCamera />}
      </div>

      <h2>{title}</h2>

      {description && (
        <p className="text-secondary">
          {description}
        </p>
      )}

      {actionLabel && onAction && (
        <Button onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </section>
  );
}

export default EmptyState;