import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { type FormEvent, useState } from "react";

import { ApiClientError, isBackendConfigured, submitContactEnquiry } from "@/lib/api";
import { SERVICE_CATEGORY_NAMES, SHOP_DETAILS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ContactFaqSectionProps {
  initialService?: string;
}

interface SubmissionState {
  kind: "idle" | "submitting" | "delivered" | "unconfigured" | "error";
  title?: string;
  message?: string;
  fieldErrors?: Record<string, string>;
}

const MOBILE_PATTERN = /^(?:\+91|91|0)?([6-9]\d{9})$/;

function resolveInitialService(raw?: string): string {
  if (!raw) {
    return SERVICE_CATEGORY_NAMES[0];
  }
  const match = SERVICE_CATEGORY_NAMES.find(
    (name) => name.toLowerCase() === raw.trim().toLowerCase()
  );
  return match ?? SERVICE_CATEGORY_NAMES[0];
}

export function ContactFaqSection({ initialService }: ContactFaqSectionProps) {
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [serviceEnquiry, setServiceEnquiry] = useState<string>(() =>
    resolveInitialService(initialService)
  );
  const [message, setMessage] = useState("");
  const [state, setState] = useState<SubmissionState>({ kind: "idle" });

  function validateClientSide(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!MOBILE_PATTERN.test(mobileNumber.replace(/[\s-]+/g, ""))) {
      errors.mobile_number =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }
    if (message.trim().length < 10) {
      errors.message = "Please describe your enquiry in at least 10 characters.";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const clientErrors = validateClientSide();
    if (Object.keys(clientErrors).length > 0) {
      setState({
        kind: "error",
        title: "Please review the highlighted fields",
        message: "Correct the highlighted fields above before submitting.",
        fieldErrors: clientErrors,
      });
      return;
    }

    if (!isBackendConfigured()) {
      setState({
        kind: "unconfigured",
        title: "Validation passed — please call or visit our desk",
        message: `You can reach us directly at ${SHOP_DETAILS.phoneDisplay} or visit ${SHOP_DETAILS.address}.`,
      });
      return;
    }

    setState({ kind: "submitting" });

    try {
      const response = await submitContactEnquiry({
        name: name.trim(),
        mobile_number: mobileNumber.trim(),
        service_enquiry: serviceEnquiry.trim(),
        message: message.trim(),
      });
      setState({
        kind: "delivered",
        title: "Enquiry submitted",
        message: response.message,
      });
      setName("");
      setMobileNumber("");
      setMessage("");
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.status === 503 && err.code === "CONTACT_DELIVERY_NOT_CONFIGURED") {
          setState({
            kind: "unconfigured",
            title: "Validated by backend — please call or WhatsApp our shop",
            message: `${err.message} Call ${SHOP_DETAILS.phoneDisplay}.`,
          });
          return;
        }
        const fieldErrors: Record<string, string> = {};
        if (Array.isArray(err.details)) {
          for (const item of err.details) {
            if (item && typeof item === "object" && "field" in item && "message" in item) {
              fieldErrors[String(item.field).replace(/^body\./, "")] = String(item.message);
            }
          }
        }
        setState({
          kind: "error",
          title: "Submission could not be completed",
          message: err.message,
          fieldErrors,
        });
        return;
      }
      setState({
        kind: "error",
        title: "Network error",
        message: `Unable to reach the backend API right now. Please call ${SHOP_DETAILS.phoneDisplay}.`,
      });
    }
  }

  return (
    <section id="contact" className="bg-[var(--background)] py-16 text-[var(--foreground)] sm:py-22">
      <div className="mx-auto max-w-[1284px] px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--card)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] lg:grid-cols-12">
          {/* Left Shop Details Panel */}
          <div className="flex flex-col justify-between border-b border-[var(--border)] bg-[var(--muted)]/55 p-8 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                SERVICE ENQUIRY DESK
              </span>
              <h2 className="mt-4 text-2xl font-semibold leading-tight text-[var(--foreground)] sm:text-3xl">
                {SHOP_DETAILS.englishName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {SHOP_DETAILS.tagline}
              </p>

              <div className="mt-7 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <p className="leading-relaxed text-[var(--foreground)]">{SHOP_DETAILS.address}</p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <a
                      href={SHOP_DETAILS.phoneHref}
                      className="font-mono font-semibold text-[var(--foreground)] underline decoration-[var(--accent)] underline-offset-4"
                    >
                      {SHOP_DETAILS.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                      Tap to call directly
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    <p className="font-medium text-[var(--foreground)]">Opening Hours</p>
                    <p>{SHOP_DETAILS.hours.monSat}</p>
                    <p>{SHOP_DETAILS.hours.sunday}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={SHOP_DETAILS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-medium text-[var(--primary-foreground)]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={SHOP_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent)]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {/* Important Note / Disclaimer */}
              <div className="rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 p-4 text-[var(--foreground)]">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--accent)]">
                  <Info className="h-4 w-4" />
                  <span>Important Note</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed">{SHOP_DETAILS.disclaimer}</p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 text-[var(--muted-foreground)]">
                <p className="flex items-center gap-2 text-xs font-semibold text-[var(--foreground)]">
                  <ShieldAlert className="h-4 w-4 text-[var(--accent)]" />
                  <span>Privacy Hygiene</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  Never submit Aadhaar numbers, passwords, or OTPs in this public enquiry form.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="bg-[var(--card)] p-8 sm:p-10 lg:col-span-7">
            <h3 className="text-2xl font-semibold text-[var(--foreground)]">
              Send Service Enquiry
            </h3>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              Ask about Online Form Filling, Xerox, Domestic Money Transfer, or required documents.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="netguru-name" className="block text-sm font-medium text-[var(--foreground)]">
                    Full Name
                  </label>
                  <input
                    id="netguru-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--muted)]/50 px-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {state.fieldErrors?.name ? (
                    <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                      {state.fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="netguru-mobile" className="block text-sm font-medium text-[var(--foreground)]">
                    Mobile Number
                  </label>
                  <input
                    id="netguru-mobile"
                    type="tel"
                    inputMode="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit Indian mobile"
                    className="mt-1.5 h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--muted)]/50 px-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {state.fieldErrors?.mobile_number ? (
                    <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                      {state.fieldErrors.mobile_number}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="netguru-service" className="block text-sm font-medium text-[var(--foreground)]">
                  Service Enquiry Category
                </label>
                <select
                  id="netguru-service"
                  value={serviceEnquiry}
                  onChange={(e) => setServiceEnquiry(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--muted)]/50 px-4 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none"
                >
                  {SERVICE_CATEGORY_NAMES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[var(--card)] text-[var(--foreground)]">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="netguru-message" className="block text-sm font-medium text-[var(--foreground)]">
                    Message
                  </label>
                  <span className="font-mono text-[11px] text-[var(--muted-foreground)]">
                    {message.trim().length}/1000
                  </span>
                </div>
                <textarea
                  id="netguru-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Mention the form, xerox, or money transfer help you need..."
                  className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--muted)]/50 p-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:outline-none"
                />
                {state.fieldErrors?.message ? (
                  <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                    {state.fieldErrors.message}
                  </p>
                ) : null}
              </div>

              {state.kind !== "idle" && state.kind !== "submitting" ? (
                <div
                  role="status"
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border p-4 text-sm",
                    state.kind === "delivered"
                      ? "border-[#00bb7f]/40 bg-[#00bb7f]/10 text-[var(--foreground)]"
                      : "border-[var(--accent)]/45 bg-[var(--accent)]/10 text-[var(--foreground)]"
                  )}
                >
                  {state.kind === "delivered" ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00bb7f]" />
                  ) : state.kind === "unconfigured" ? (
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                  )}
                  <div>
                    <p className="font-semibold">{state.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
                      {state.message}
                    </p>
                  </div>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={state.kind === "submitting"}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[var(--primary)] px-6 text-sm font-medium text-[var(--primary-foreground)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {state.kind === "submitting" ? "Validating..." : "Send Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
