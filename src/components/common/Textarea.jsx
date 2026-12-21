import { useId } from "react";

function Textarea({
  label,
  error,
  id,
  rows = 4,
  maxLength,
  value,
  className = "",
  ...props
}) {
  const generatedId = useId();
  const textareaId = id || generatedId;
  const errorId = `${textareaId}-error`;

  return (
    <div className="ig-field">
      {label && (
        <label htmlFor={textareaId}>
          {label}
        </label>
      )}

      <textarea
        {...props}
        id={textareaId}
        rows={rows}
        maxLength={maxLength}
        value={value}
        className={`input ig-textarea ${error ? "ig-input-error" : ""} ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : props["aria-describedby"]}
      />

      {maxLength && typeof value === "string" && (
        <small className="ig-character-count">
          {value.length}/{maxLength}
        </small>
      )}

      {error && (
        <small id={errorId} className="ig-field-error">
          {error}
        </small>
      )}
    </div>
  );
}

export default Textarea;