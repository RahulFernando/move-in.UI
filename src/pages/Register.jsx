import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { validateField, validateForm } from "../utils/validators";
import { registerMember } from "../services/memberService";
import FormField from "../components/ui/FormField";

/* ── Initial state ───────────────────────────────────────────────────────── */
const BLANK_FORM = {
  fullName: "",
  email: "",
  dateOfBirth: "",
  nationalIdNumber: "",
  contactNumber: "",
  parentContactNumber: "",
  address: {
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Sri Lanka",
  },
};

/* All field names that need to be marked touched on submit */
const ALL_FIELDS = [
  "fullName",
  "email",
  "dateOfBirth",
  "nationalIdNumber",
  "contactNumber",
  "parentContactNumber",
  "address.street",
  "address.city",
  "address.state",
  "address.postalCode",
  "address.country",
];

/* ── Section wrapper ──────────────────────────────────────────────────────── */
function Section({ title, icon, children }) {
  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 mb-5 transition-all duration-300 hover:border-gray-700/60">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-800/60">
        <span className="text-2xl leading-none">{icon}</span>
        <h2 className="text-base font-semibold text-white tracking-wide">
          {title}
        </h2>
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

/* ── Success screen ───────────────────────────────────────────────────────── */
function SuccessScreen({ member, onReset }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-lg w-full text-center animate-fade-in-up">
        {/* Icon */}
        <div className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-8">
          <svg
            className="w-12 h-12 text-green-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
          Registration <span className="gradient-text">Successful!</span>
        </h2>
        <p className="text-gray-400 mb-2">
          <span className="font-semibold text-white">{member?.fullName}</span>{" "}
          has been registered successfully.
        </p>
        <p className="text-gray-500 text-sm mb-10">
          Member ID:{" "}
          <span className="font-mono text-gray-400">{member?._id}</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onReset}
            className="btn-primary text-sm min-w-44 text-center"
          >
            <span>Register Another Member</span>
          </button>
          <Link to="/" className="btn-outline text-sm min-w-36 text-center">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── Main Register page ───────────────────────────────────────────────────── */
export default function Register() {
  const [form, setForm] = useState(BLANK_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(null); // holds created member

  /* ── Helpers ── */
  const getFieldValue = (name) => {
    if (name.startsWith("address.")) return form.address[name.split(".")[1]];
    return form[name];
  };

  /* ── Handlers ── */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      if (name.startsWith("address.")) {
        const key = name.split(".")[1];
        return { ...prev, address: { ...prev.address, [key]: value } };
      }
      return { ...prev, [name]: value };
    });

    // Clear error for this field as user types
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const err = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[name] = err;
      else delete next[name];
      return next;
    });
  }, []);

  const handleReset = () => {
    setForm(BLANK_FORM);
    setErrors({});
    setTouched({});
    setRegistered(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark everything as touched so all errors become visible
    const allTouched = Object.fromEntries(ALL_FIELDS.map((f) => [f, true]));
    setTouched(allTouched);

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please fix the highlighted errors before submitting.");
      // Scroll to first error
      const firstErrorEl = document.querySelector('[data-error="true"]');
      firstErrorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        parentContactNumber: form.parentContactNumber.trim() || null,
        dateOfBirth: form.dateOfBirth || null,
      };

      const { data } = await registerMember(payload);
      setRegistered(data.data);
      toast.success("Member registered successfully!");
    } catch (err) {
      const status = err.response?.status;
      const message =
        err.response?.data?.message || err.message || "Registration failed.";

      // Merge API field-level errors into state
      const apiErrors = err.response?.data?.errors ?? {};
      const mapped = {};
      Object.entries(apiErrors).forEach(([field, msgs]) => {
        mapped[field] = Array.isArray(msgs) ? msgs[0] : String(msgs);
      });
      if (Object.keys(mapped).length)
        setErrors((prev) => ({ ...prev, ...mapped }));

      toast.error(status === 409 ? message : `Error: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  /* ── Error prop helper: only show if field was touched ── */
  const err = (name) => (touched[name] ? errors[name] : undefined);

  /* ── Render success screen ── */
  if (registered)
    return <SuccessScreen member={registered} onReset={handleReset} />;

  /* ── Count visible errors for the submit guard label ── */
  const touchedErrorCount = ALL_FIELDS.filter(
    (f) => touched[f] && errors[f],
  ).length;

  /* ─────────────────────────────────────────────────────────────────────── */
  return (
    <div className="relative min-h-screen px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/6 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* ── Page header ── */}
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors duration-200 mb-6 group"
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-2 tracking-tight">
            Member <span className="gradient-text">Registration</span>
          </h1>
          <p className="text-gray-400">
            Fill in the details below to register a new member. Fields marked{" "}
            <span className="text-indigo-400 font-semibold">*</span> are
            required.
          </p>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Section 1 — Personal Information */}
          <Section title="Personal Information" icon="👤">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                label="Full Name"
                name="fullName"
                placeholder="e.g. Kamal Perera"
                value={form.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("fullName")}
                required
              />
              <FormField
                label="Email Address"
                name="email"
                type="email"
                placeholder="e.g. kamal@example.com"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("email")}
                required
              />
            </div>
            <div className="max-w-sm">
              <FormField
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                hint="Optional"
                value={form.dateOfBirth}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("dateOfBirth")}
                max={new Date().toISOString().split("T")[0]}
              />
            </div>
          </Section>

          {/* Section 2 — Identity */}
          <Section title="Identity" icon="🪪">
            <FormField
              label="National ID Number"
              name="nationalIdNumber"
              placeholder="e.g. 956781234V  or  199508201234"
              hint="Old: 9 digits + V/X  ·  New: 12 digits"
              value={form.nationalIdNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              error={err("nationalIdNumber")}
              required
            />
          </Section>

          {/* Section 3 — Contact Details */}
          <Section title="Contact Details" icon="📞">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                label="Contact Number"
                name="contactNumber"
                type="tel"
                placeholder="e.g. 0771234567"
                hint="10-digit local number"
                value={form.contactNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("contactNumber")}
                required
              />
              <FormField
                label="Parent / Guardian Contact"
                name="parentContactNumber"
                type="tel"
                placeholder="e.g. 0112345678"
                hint="Optional"
                value={form.parentContactNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("parentContactNumber")}
              />
            </div>
          </Section>

          {/* Section 4 — Address */}
          <Section title="Address" icon="📍">
            <FormField
              label="Street"
              name="address.street"
              placeholder="e.g. 123 Galle Road"
              value={form.address.street}
              onChange={handleChange}
              onBlur={handleBlur}
              error={err("address.street")}
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                label="City"
                name="address.city"
                placeholder="e.g. Colombo"
                value={form.address.city}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("address.city")}
                required
              />
              <FormField
                label="State / Province"
                name="address.state"
                placeholder="e.g. Western Province"
                value={form.address.state}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("address.state")}
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                label="Postal Code"
                name="address.postalCode"
                placeholder="e.g. 00300"
                value={form.address.postalCode}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("address.postalCode")}
                required
              />
              <FormField
                label="Country"
                name="address.country"
                placeholder="Sri Lanka"
                hint="Optional — defaults to Sri Lanka"
                value={form.address.country}
                onChange={handleChange}
                onBlur={handleBlur}
                error={err("address.country")}
              />
            </div>
          </Section>

          {/* ── Error summary badge ── */}
          {touchedErrorCount > 0 && (
            <div
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 mb-5 animate-fade-in-up"
              style={{ animationDuration: "0.2s" }}
            >
              <svg
                className="w-4 h-4 text-red-400 shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-sm text-red-400 font-medium">
                {touchedErrorCount} field
                {touchedErrorCount > 1 ? "s need" : " needs"} attention before
                submitting.
              </p>
            </div>
          )}

          {/* ── Form actions ── */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex-1 text-base justify-center flex items-center gap-3"
            >
              {submitting ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  <span>Registering…</span>
                </>
              ) : (
                <span>Register Member</span>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={submitting}
              className="btn-outline sm:w-auto px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Reset Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
