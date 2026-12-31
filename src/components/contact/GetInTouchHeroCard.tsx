import "./GetInTouchHeroCard.css";

import { motion, useReducedMotion } from "motion/react";
import { type FormEvent, useState } from "react";

import { ApiClientError, isBackendConfigured, submitContactEnquiry } from "@/lib/api";
import { SERVICE_CATEGORY_NAMES, SHOP_DETAILS } from "@/lib/constants";

interface GetInTouchHeroCardProps {
  initialService?: string;
}

const TOPIC_CHIPS = [
  { label: "MP Online", value: "MP Online Services" },
  { label: "Govt Job Forms", value: "Government Job Forms" },
  { label: "Entrance Exams", value: "Entrance Examination Forms" },
  { label: "Admissions & Aid", value: "College Admissions" },
  { label: "Xerox & Transfer", value: "Xerox / Photocopy Service" },
] as const;

const MOBILE_PATTERN = /^(?:\+91|91|0)?([6-9]\d{9})$/;
const EASE_REVEAL = [0.16, 1, 0.3, 1] as const;

function resolveInitialChip(raw?: string): string {
  if (!raw) return "";
  const normalized = raw.trim().toLowerCase();
  const chip = TOPIC_CHIPS.find(
    (c) => c.label.toLowerCase() === normalized || c.value.toLowerCase() === normalized
  );
  if (chip) return chip.value;
  const full = SERVICE_CATEGORY_NAMES.find((n) => n.toLowerCase() === normalized);
  return full ?? "";
}

interface StatusState {
  kind: "idle" | "submitting" | "delivered" | "unconfigured" | "error";
  text?: string;
  fieldErrors?: Record<string, string>;
}

export function GetInTouchHeroCard({ initialService }: GetInTouchHeroCardProps) {
  const reducedMotion = Boolean(useReducedMotion());

  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [portalNote, setPortalNote] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>(() =>
    resolveInitialChip(initialService)
  );
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<StatusState>({ kind: "idle" });

  function toggleChip(value: string) {
    setSelectedTopic((prev) => (prev === value ? "" : value));
  }

  function validateFields(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!MOBILE_PATTERN.test(mobileNumber.replace(/[\s-]+/g, ""))) {
      errors.mobile_number =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }
    if (message.trim().length < 10) {
      errors.message = "A few lines about your form or documents (10+ characters) help us reply.";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const fieldErrors = validateFields();
    if (Object.keys(fieldErrors).length > 0) {
      setStatus({
        kind: "error",
        text: "Please check the highlighted fields above before sending.",
        fieldErrors,
      });
      return;
    }

    const serviceEnquiry = selectedTopic || "Online Form Filling & Apply Service";
    const combinedMessage = portalNote.trim()
      ? `[Portal / Exam: ${portalNote.trim()}] ${message.trim()}`
      : message.trim();

    if (!isBackendConfigured()) {
      setStatus({
        kind: "unconfigured",
        text: `Details validated. Please call ${SHOP_DETAILS.phoneDisplay} or visit our Bhawarkua, Indore desk directly.`,
      });
      return;
    }

    setStatus({ kind: "submitting" });

    try {
      const response = await submitContactEnquiry({
        name: name.trim(),
        mobile_number: mobileNumber.trim(),
        service_enquiry: serviceEnquiry,
        message: combinedMessage,
      });
      setStatus({ kind: "delivered", text: response.message });
      setName("");
      setMobileNumber("");
      setPortalNote("");
      setMessage("");
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.status === 503 && err.code === "CONTACT_DELIVERY_NOT_CONFIGURED") {
          setStatus({
            kind: "unconfigured",
            text: `${err.message} Call ${SHOP_DETAILS.phoneDisplay} or WhatsApp our desk directly.`,
          });
          return;
        }
        const apiFieldErrors: Record<string, string> = {};
        if (Array.isArray(err.details)) {
          for (const item of err.details) {
            if (item && typeof item === "object" && "field" in item && "message" in item) {
              apiFieldErrors[String(item.field).replace(/^body\./, "")] = String(item.message);
            }
          }
        }
        setStatus({
          kind: "error",
          text: err.message,
          fieldErrors: apiFieldErrors,
        });
        return;
      }

      setStatus({
        kind: "error",
        text: `Could not reach the backend API right now. Call ${SHOP_DETAILS.phoneDisplay} for immediate help.`,
      });
    }
  }

  return (
    <section className="gtf-section" aria-label="Get in touch with NetGuru Desk">
      <div className="gtf-wrap">
        <div className="gtf-grid">
          {/* Left Editorial Column */}
          <motion.div
            className="gtf-left"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: EASE_REVEAL }}
          >
            <h2 className="gtf-title">
              Get in touch,{" "}
              <span className="gtf-title-accent">whenever you’re ready.</span>
            </h2>

            <p className="gtf-subtitle">
              Send a short note about your form, admission, or document scan. Call{" "}
              {SHOP_DETAILS.phoneDisplay} or walk into our Bhawarkua desk.
            </p>

            <dl className="gtf-dl">
              <div className="gtf-dl-row">
                <dt className="gtf-dt">Phone</dt>
                <dd className="gtf-dd">
                  <a href={SHOP_DETAILS.phoneHref}>{SHOP_DETAILS.phoneDisplay}</a>
                </dd>
              </div>
              <div className="gtf-dl-row">
                <dt className="gtf-dt">WhatsApp</dt>
                <dd className="gtf-dd">
                  <a
                    href={SHOP_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message Bhawarkua Desk ↗
                  </a>
                </dd>
              </div>
              <div className="gtf-dl-row">
                <dt className="gtf-dt">Desk</dt>
                <dd className="gtf-dd">{SHOP_DETAILS.address}</dd>
              </div>
              <div className="gtf-dl-row">
                <dt className="gtf-dt">Hours</dt>
                <dd className="gtf-dd">{SHOP_DETAILS.hours.compact}</dd>
              </div>
            </dl>
          </motion.div>

          {/* Right White Rounded Card Form */}
          <motion.div
            className="gtf-card"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_REVEAL }}
          >
            <form onSubmit={handleSubmit} className="gtf-form" noValidate>
              <input type="hidden" name="topic" value={selectedTopic} />

              <div className="gtf-row2">
                <div className="gtf-field">
                  <label htmlFor="gtf-name" className="gtf-label">
                    Your name
                  </label>
                  <input
                    id="gtf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="gtf-input"
                  />
                  {status.fieldErrors?.name ? (
                    <p className="gtf-field-error">{status.fieldErrors.name}</p>
                  ) : null}
                </div>

                <div className="gtf-field">
                  <label htmlFor="gtf-mobile" className="gtf-label">
                    Mobile number
                  </label>
                  <input
                    id="gtf-mobile"
                    name="mobile_number"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="9876543210"
                    className="gtf-input"
                  />
                  {status.fieldErrors?.mobile_number ? (
                    <p className="gtf-field-error">{status.fieldErrors.mobile_number}</p>
                  ) : null}
                </div>
              </div>

              <div className="gtf-field">
                <label htmlFor="gtf-portal" className="gtf-label">
                  Exam or portal (optional)
                </label>
                <input
                  id="gtf-portal"
                  name="portal_note"
                  type="text"
                  value={portalNote}
                  onChange={(e) => setPortalNote(e.target.value)}
                  placeholder="e.g. MP Online Domicile, MPESB, SSC, MP e-Pravesh"
                  className="gtf-input"
                />
              </div>

              <div>
                <span id="gtf-topic-label" className="gtf-radiogroup-label">
                  What would you like support with?
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby="gtf-topic-label"
                  className="gtf-chips"
                >
                  {TOPIC_CHIPS.map((chip) => {
                    const checked = selectedTopic === chip.value;
                    return (
                      <button
                        key={chip.value}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        onClick={() => toggleChip(chip.value)}
                        className="gtf-chip"
                      >
                        {chip.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="gtf-field">
                <label htmlFor="gtf-message" className="gtf-label">
                  Message
                </label>
                <textarea
                  id="gtf-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="A few lines about the form, certificate, or documents you need help with."
                  className="gtf-input gtf-textarea"
                />
                {status.fieldErrors?.message ? (
                  <p className="gtf-field-error">{status.fieldErrors.message}</p>
                ) : null}
              </div>

              <div className="gtf-footer">
                <p className="gtf-privacy">
                  Your note stays private; do not enter Aadhaar or sensitive IDs here.
                </p>

                <button
                  type="submit"
                  disabled={status.kind === "submitting"}
                  className="gtf-btn"
                >
                  {status.kind === "submitting" ? "Sending..." : "Send message"}
                </button>
              </div>

              <div aria-live="polite" style={{ minHeight: 0 }}>
                {status.text ? (
                  <p
                    className={
                      status.kind === "error"
                        ? "gtf-status gtf-status-error"
                        : "gtf-status"
                    }
                  >
                    {status.text}
                  </p>
                ) : null}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
