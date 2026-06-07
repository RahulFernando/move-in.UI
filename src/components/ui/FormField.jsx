/**
 * FormField — reusable labelled input with error and hint display.
 *
 * Props
 *  label       string   — visible label text
 *  name        string   — input name / id (supports "address.city" notation)
 *  type        string   — HTML input type (default "text")
 *  value       string   — controlled value
 *  onChange    fn       — change handler
 *  onBlur      fn       — blur handler (for touched validation)
 *  error       string   — error message to display (falsy = no error state)
 *  hint        string   — small helper text below the field
 *  required    bool     — shows red asterisk next to label
 *  placeholder string
 *  max / min   string   — native HTML date constraints etc.
 */
export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  hint,
  required = false,
  placeholder,
  max,
  min,
}) {
  const hasError = Boolean(error);

  return (
    <div className="flex flex-col gap-1.5">
      {/* Label */}
      <label
        htmlFor={name}
        className="flex items-center gap-1.5 text-sm font-medium text-gray-300 select-none"
      >
        {label}
        {required && <span className="text-indigo-400 leading-none">*</span>}
        {!required && hint && (
          <span className="text-gray-600 font-normal text-xs ml-0.5">
            — {hint}
          </span>
        )}
      </label>

      {/* Input wrapper */}
      <div className="relative">
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          max={max}
          min={min}
          autoComplete="off"
          className={[
            "w-full px-4 py-3 rounded-xl text-sm font-medium bg-gray-900/80 text-white",
            "placeholder:text-gray-600 border transition-all duration-200",
            "focus:ring-2",
            hasError
              ? "border-red-500/60 bg-red-500/5 focus:border-red-500/70 focus:ring-red-500/20"
              : "border-gray-700/70 hover:border-gray-600/80 focus:border-indigo-500/60 focus:ring-indigo-500/20",
            type === "date" && !value ? "text-gray-600" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        />

        {/* Error icon */}
        {hasError && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
            <svg
              className="w-4 h-4 text-red-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        )}
      </div>

      {/* Error message */}
      {hasError && (
        <p
          className="text-xs text-red-400 flex items-start gap-1 mt-0.5 animate-fade-in-up"
          style={{ animationDuration: "0.2s" }}
        >
          {error}
        </p>
      )}

      {/* Hint (only shown when no error) */}
      {!hasError && required && hint && (
        <p className="text-xs text-gray-600 mt-0.5">{hint}</p>
      )}
    </div>
  );
}
