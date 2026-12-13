import { useId, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { submitWebsiteLead } from "@/lib/leadSubmission";
import { getLeadContext } from "@/lib/leadContext";
import { isValidIsraeliPhone, PHONE_ERROR_MESSAGE } from "@/lib/validation";

/**
 * The one lead form for investor accompaniment — on /premium, on the home
 * page and on the campaign page /lp/premium. Same fields, same pipeline
 * (submitWebsiteLead → CRM + Make), same thank-you page; only `source`
 * differs, so the CRM shows where each lead came from.
 */
export type LeadFormSource = "premium-investors" | "premium-campaign";

const LEAD_SERVICE = "premium";

/** How each source describes itself in the lead's message. */
const ORIGIN: Record<LeadFormSource, string> = {
  "premium-investors": "אתר, ליווי משקיעים",
  "premium-campaign": "קמפיין ליווי משקיעים",
};

/** The id every "שיחת היכרות" link on the site points at. */
export const LEAD_FORM_ID = "lead-form";

/* Required agreement to store the details and call back about this
   request. It is NOT marketing (spam-law 30A) consent, so leads from this
   page go out with marketingConsent: false; the wording is recorded in the
   lead's message instead. */
const AGREE_TEXT = "אני מאשר/ת לקרנף נדל״ן לשמור את הפרטים וליצור איתי קשר.";

/** One label for every control that leads to (or submits) the form. */
export const CTA_LABEL = "לתיאום שיחת היכרות";

const GOALS = ["השקעה", "מגורים"] as const;

/** Estimated equity, in words — same brackets as /premium, merged to four. */
const EQUITY_OPTIONS = ["עד 250,000 ש״ח", "250,000 עד 500,000 ש״ח", "500,000 עד 1,000,000 ש״ח", "מעל 1,000,000 ש״ח"];


const ink = "text-foreground";
const muted = "text-muted-foreground";

const LeadForm = ({ source }: { source: LeadFormSource }) => {
  const uid = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");
  const [equity, setEquity] = useState("");
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string; consent?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const thankYou = `/thank-you?src=${source}&service=${LEAD_SERVICE}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "נא למלא שם";
    if (!isValidIsraeliPhone(phone)) next.phone = phone.trim() ? PHONE_ERROR_MESSAGE : "נא למלא מספר טלפון";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = "כתובת המייל אינה תקינה";
    if (!consent) next.consent = "כדי שנוכל לחזור אליכם, סמנו את האישור";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`${uid}-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    if (company) {
      navigate(thankYou);
      return;
    }
    setSubmitting(true);
    try {
      const ad = getLeadContext().utm_content;
      const parts = [`מהות הפנייה: שיחת היכרות ללא התחייבות, ${ORIGIN[source]}`];
      if (goal) parts.push(`מטרה: ${goal}`);
      if (ad) parts.push(`מודעה: ${ad}`);
      parts.push(`אישר/ה: ${AGREE_TEXT}`);
      await submitWebsiteLead({
        name: name.trim(),
        phone,
        email: email.trim() || undefined,
        equity: equity || undefined,
        stage: goal || undefined,
        service: LEAD_SERVICE,
        source,
        message: parts.join(" | "),
        marketingConsent: false,
      });
      navigate(thankYou);
    } catch {
      toast({
        title: "הפרטים לא נשלחו",
        description: "בדקו את החיבור לאינטרנט ונסו שוב בעוד רגע.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const field = (hasError?: string) =>
    `block w-full h-[3.25rem] lg:h-12 rounded-xl border bg-white px-4 text-body ${ink} placeholder:text-muted-foreground outline-none transition-[border-color,box-shadow] duration-150 ${
      hasError
        ? "border-destructive focus:ring-4 focus:ring-destructive/15"
        : "border-border hover:border-foreground/40 focus:border-foreground focus:ring-4 focus:ring-foreground/10"
    }`;
  const label = `mb-1.5 block text-label font-semibold ${ink}`;
  const optional = <span className={`font-normal ${muted}`}> (לא חובה)</span>;
  const error = (key: keyof typeof errors) =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} role="alert" className="mt-1.5 text-label text-[hsl(0_70%_40%)]">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 text-right lg:grid-cols-2 lg:gap-x-3 lg:gap-y-3">
      <div>
        <label htmlFor={`${uid}-name`} className={label}>
          שם מלא
        </label>
        <input
          id={`${uid}-name`}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          className={field(errors.name)}
        />
        {error("name")}
      </div>

      <div>
        <label htmlFor={`${uid}-phone`} className={label}>
          טלפון
        </label>
        <input
          id={`${uid}-phone`}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onBlur={() =>
            setErrors((prev) => ({
              ...prev,
              phone: phone.trim() && !isValidIsraeliPhone(phone) ? PHONE_ERROR_MESSAGE : undefined,
            }))
          }
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
          className={`${field(errors.phone)} text-right`}
        />
        {error("phone")}
      </div>

      <div>
        <label htmlFor={`${uid}-email`} className={label}>
          אימייל{optional}
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? `${uid}-email-error` : undefined}
          className={`${field(errors.email)} text-right`}
        />
        {error("email")}
      </div>

      <div>
        <label htmlFor={`${uid}-equity`} className={label}>
          הון עצמי משוער{optional}
        </label>
        <div className="relative">
          <select
            id={`${uid}-equity`}
            value={equity}
            onChange={(e) => setEquity(e.target.value)}
            className={`${field()} appearance-none pe-4 ps-10 ${equity ? "" : "text-muted-foreground"}`}
          >
            <option value="">בחרו טווח</option>
            {EQUITY_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <svg
            aria-hidden
            viewBox="0 0 12 8"
            className={`pointer-events-none absolute left-4 top-1/2 h-2 w-3 -translate-y-1/2 ${muted}`}
          >
            <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <fieldset className="lg:col-span-2">
        <legend className={label}>מה המטרה?{optional}</legend>
        <div className="grid grid-cols-2 gap-2.5" role="radiogroup">
          {GOALS.map((g) => {
            const on = goal === g;
            return (
              <button
                key={g}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setGoal(on ? "" : g)}
                className={`h-[3.25rem] lg:h-12 rounded-xl border text-body font-normal transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                  on
                    ? "border-foreground bg-foreground text-background"
                    : `border-border bg-white ${ink} hover:border-foreground/40`
                }`}
              >
                {g === "השקעה" ? "נכס להשקעה" : "דירה למגורים"}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Honeypot — invisible to people */}
      <div className="absolute -z-10 h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
        <label htmlFor={`${uid}-company`}>חברה</label>
        <input
          id={`${uid}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div className="lg:col-span-2">
        <label
          htmlFor={`${uid}-consent`}
          className={`flex cursor-pointer items-start gap-3 rounded-xl p-3.5 transition-colors duration-150 ${
            errors.consent ? "bg-destructive/5 ring-1 ring-destructive/50" : "bg-secondary"
          }`}
        >
          <span className="relative mt-0.5 flex h-5 w-5 shrink-0">
            <input
              id={`${uid}-consent`}
              type="checkbox"
              checked={consent}
              required
              onChange={(e) => {
                setConsent(e.target.checked);
                if (e.target.checked) setErrors((prev) => ({ ...prev, consent: undefined }));
              }}
              aria-invalid={!!errors.consent}
              aria-describedby={`${uid}-consent-note${errors.consent ? ` ${uid}-consent-error` : ""}`}
              className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-foreground/40 bg-white transition-colors checked:border-foreground checked:bg-foreground focus-visible:ring-4 focus-visible:ring-foreground/15"
            />
            <Check
              size={14}
              strokeWidth={3}
              aria-hidden
              className="pointer-events-none absolute left-[3px] top-[3px] text-white opacity-0 peer-checked:opacity-100"
            />
          </span>
          <span className="text-body leading-relaxed">
            <span className={ink}>{AGREE_TEXT}</span>
            <span id={`${uid}-consent-note`} className={`block text-label ${muted}`}>
              הפרטים לא יועברו לצד שלישי.{" "}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
                מדיניות הפרטיות
              </Link>
            </span>
          </span>
        </label>
        {error("consent")}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full lg:col-span-2 disabled:opacity-75"
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-foreground/30 border-t-foreground" aria-hidden />
            שולחים את הפרטים
          </>
        ) : (
          CTA_LABEL
        )}
      </button>
      <p className={`text-center text-label lg:col-span-2 ${muted}`}>שיחת ההיכרות ללא עלות וללא התחייבות.</p>
    </form>
  );
};

export default LeadForm;
