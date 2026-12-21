import { FiAlertCircle } from "react-icons/fi";
import EmptyState from "./EmptyState";

function ErrorState({
  title = "Something went wrong",
  description = "Please try again.",
  onRetry,
}) {
  return (
    <EmptyState
      icon={<FiAlertCircle />}
      title={title}
      description={description}
      actionLabel={onRetry ? "Try Again" : undefined}
      onAction={onRetry}
    />
  );
}

export default ErrorState;