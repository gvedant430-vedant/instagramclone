import { useId } from "react";

function Input({
  label,
  error,
  id,
  type = "text",
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="ig-field">
      {label && (
        <label htmlFor={inputId}>
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        type={type}
        className={`input ig-input ${error ? "ig-input-error" : ""} ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : props["aria-describedby"]}
      />

      {error && (
        <small id={errorId} className="ig-field-error">
          {error}
        </small>
      )}
    </div>
  );
}

export default Input;