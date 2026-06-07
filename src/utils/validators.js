/* ── Regex constants ─────────────────────────────────────────────────────── */
/** Password: minimum 8 characters */
export const PASSWORD_MIN = 8;

/** Old NIC: 9 digits + V/v/X/x  |  New NIC: 12 digits */
export const NIC_REGEX = /^(?:\d{9}[vVxX]|\d{12})$/;

/** Exactly 10 digits — no spaces, dashes, or country-code prefix */
export const PHONE_REGEX = /^\d{10}$/;

/** Basic email sanity check (mirrors backend) */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Allowed characters in a full name */
export const NAME_REGEX = /^[a-zA-ZÀ-ÖØ-öø-ÿ\s'\-.]+$/;

/* ── Single-field validator ──────────────────────────────────────────────── */
/**
 * Validate one field by name.
 * `name` uses dot-notation for nested address fields, e.g. "address.city".
 *
 * @param  {string} name  - field name
 * @param  {string} value - current value (may be undefined/null)
 * @returns {string|null} error message or null when valid
 */
export function validateField(name, value) {
  const v = (value ?? "").toString().trim();

  switch (name) {
    case "fullName":
      if (!v) return "Full name is required";
      if (v.length < 2) return "Full name must be at least 2 characters";
      if (v.length > 100) return "Full name must not exceed 100 characters";
      if (!NAME_REGEX.test(v)) return "Full name contains invalid characters";
      return null;

    case "email":
      if (!v) return "Email is required";
      if (!EMAIL_REGEX.test(v)) return "Please provide a valid email address";
      return null;

    case "nationalIdNumber":
      if (!v) return "National ID number is required";
      if (!NIC_REGEX.test(v))
        return "Must be old format (9 digits + V/X) or new format (12 digits)";
      return null;

    case "contactNumber":
      if (!v) return "Contact number is required";
      if (!PHONE_REGEX.test(v))
        return "Contact number must be exactly 10 digits";
      return null;

    case "parentContactNumber":
      if (!v) return null; // optional
      if (!PHONE_REGEX.test(v))
        return "Parent contact number must be exactly 10 digits";
      return null;

    case "dateOfBirth":
      if (!v) return null; // optional
      if (isNaN(Date.parse(v))) return "Please enter a valid date";
      if (new Date(v) >= new Date()) return "Date of birth must be in the past";
      return null;

    case "address.street":
      if (!v) return "Street is required";
      return null;

    case "address.city":
      if (!v) return "City is required";
      return null;

    case "address.state":
      if (!v) return "State / Province is required";
      return null;

    case "address.postalCode":
      if (!v) return "Postal code is required";
      return null;

    case "address.country":
      return null; // optional

    case "password":
      if (!v) return "Password is required";
      if (v.length < PASSWORD_MIN)
        return `Password must be at least ${PASSWORD_MIN} characters`;
      return null;

    default:
      return null;
  }
}

/* ── Sign-in form validator ──────────────────────────────────────────────── */
/**
 * Validate the sign-in form.
 * @param  {{ email: string, password: string }} form
 * @returns {object} map of { fieldName: errorMessage }
 */
export function validateSignInForm(form) {
  const errors = {};
  const check = (field, value) => {
    const err = validateField(field, value);
    if (err) errors[field] = err;
  };
  check("email", form.email);
  check("password", form.password);
  return errors;
}

/* ── Whole-form validator ────────────────────────────────────────────────── */
/**
 * Validate the entire form object.
 *
 * @param  {object} form - form state
 * @returns {object} map of { fieldName: errorMessage } — empty when valid
 */
export function validateForm(form) {
  const errors = {};

  const check = (field, value) => {
    const err = validateField(field, value);
    if (err) errors[field] = err;
  };

  check("fullName", form.fullName);
  check("email", form.email);
  check("nationalIdNumber", form.nationalIdNumber);
  check("contactNumber", form.contactNumber);
  check("parentContactNumber", form.parentContactNumber);
  check("dateOfBirth", form.dateOfBirth);
  check("address.street", form.address?.street);
  check("address.city", form.address?.city);
  check("address.state", form.address?.state);
  check("address.postalCode", form.address?.postalCode);
  check("address.country", form.address?.country);

  return errors;
}
