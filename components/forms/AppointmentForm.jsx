"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Copy, Phone } from "lucide-react";
import { business, whatsappLink } from "@/config/business";
import { serviceOptions } from "@/config/services";
import { contactMethods, messageLimit, validateAppointment } from "@/lib/validation";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  date: "",
  service: "",
  contactMethod: "Phone call",
  message: "",
  website: "", // honeypot
};

const fieldOrder = ["name", "phone", "email", "date", "service", "contactMethod", "message"];

function todayInIndia() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

function requestText(form) {
  return [
    "Hello, I'd like to request an appointment at DeNovo.",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email && `Email: ${form.email}`,
    `Preferred date: ${form.date}`,
    `Interested in: ${form.service}`,
    `Contact me by: ${form.contactMethod}`,
    form.message && `Note: ${form.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export default function AppointmentForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | fallback | error
  const [copied, setCopied] = useState(false);
  const [minDate, setMinDate] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef(null);
  const resultRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    startedAt.current = Date.now();
    setMinDate(todayInIndia());
    // Pre-select a treatment when arriving from a service page (?service=…).
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && serviceOptions.includes(requested)) {
      setForm((current) => ({ ...current, service: requested }));
    }
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "fallback" || status === "error") resultRef.current?.focus();
  }, [status]);

  function update(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function focusFirstError(found) {
    const first = fieldOrder.find((key) => found[key]);
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus();
  }

  async function submit(event) {
    event.preventDefault();
    const { valid, errors: found } = validateAppointment(form);
    if (!valid) {
      setErrors(found);
      focusFirstError(found);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt: startedAt.current }),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && result.ok) {
        setStatus("sent");
      } else if (result.code === "invalid" && result.errors) {
        setErrors(result.errors);
        setStatus("idle");
        focusFirstError(result.errors);
      } else if (result.code === "not_configured") {
        setStatus("fallback");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  async function copyDetails() {
    try {
      await navigator.clipboard.writeText(requestText(form));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const fieldProps = (name) => ({
    id: `appointment-${name}`,
    name,
    value: form[name],
    onChange: update,
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `appointment-${name}-error` : undefined,
  });

  const errorText = (name) =>
    errors[name] ? (
      <p id={`appointment-${name}-error`} className="field-error">
        {errors[name]}
      </p>
    ) : null;

  const whatsapp = whatsappLink(requestText(form));
  const enter = { opacity: 0, y: reduceMotion ? 0 : 10, filter: reduceMotion ? "none" : "blur(4px)" };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] } };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "sent" ? (
        <motion.div key="sent" initial={enter} animate={shown} ref={resultRef} tabIndex={-1} role="status" className="outline-none">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
            <Check size={22} aria-hidden="true" />
          </span>
          <h3 className="display-md mt-6">Request sent. Thank you, {form.name.split(" ")[0]}.</h3>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            This is a request, not a confirmed booking. The clinic will contact you by{" "}
            {form.contactMethod.toLowerCase()} to agree a time. If it&rsquo;s urgent, please call{" "}
            <a href={business.contact.phoneHref} className="link-draw tabular">
              {business.contact.phoneDisplay}
            </a>
            .
          </p>
          <button type="button" onClick={() => { setForm(emptyForm); setStatus("idle"); startedAt.current = Date.now(); }} className="btn btn-secondary mt-8">
            Send another request
          </button>
        </motion.div>
      ) : status === "fallback" || status === "error" ? (
        <motion.div key="fallback" initial={enter} animate={shown} ref={resultRef} tabIndex={-1} role="alert" className="outline-none">
          <h3 className="display-md">
            {status === "fallback" ? "Online requests aren't switched on yet." : "Your request didn't go through."}
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Nothing has been booked. Please contact the clinic directly
            {whatsapp ? " by phone or WhatsApp" : " by phone"}. Your details are still here, so you can copy them.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={business.contact.phoneHref} className="btn btn-primary tabular">
              <Phone size={17} aria-hidden="true" /> Call {business.contact.phoneDisplay}
            </a>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Send on WhatsApp
              </a>
            )}
            <button type="button" onClick={copyDetails} className="btn btn-secondary">
              {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              {copied ? "Copied" : "Copy my details"}
            </button>
          </div>
          <button type="button" onClick={() => setStatus("idle")} className="link-draw mt-7 inline-block">
            Back to the form
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" initial={enter} animate={shown} ref={formRef} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="appointment-name" className="field-label">Full name</label>
            <input {...fieldProps("name")} className="field" autoComplete="name" maxLength={80} required />
            {errorText("name")}
          </div>

          <div>
            <label htmlFor="appointment-phone" className="field-label">Phone number</label>
            <input {...fieldProps("phone")} className="field tabular" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required />
            {errorText("phone")}
          </div>

          <div>
            <label htmlFor="appointment-email" className="field-label">
              Email <span className="font-normal text-muted">(optional)</span>
            </label>
            <input {...fieldProps("email")} className="field" type="email" inputMode="email" autoComplete="email" maxLength={120} />
            {errorText("email")}
          </div>

          <div>
            <label htmlFor="appointment-date" className="field-label">Preferred date</label>
            <input {...fieldProps("date")} className="field tabular" type="date" min={minDate || undefined} required />
            {errorText("date")}
          </div>

          <div>
            <label htmlFor="appointment-service" className="field-label">I&rsquo;m interested in</label>
            <select {...fieldProps("service")} className="field appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2324483d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }} required>
              <option value="" disabled>Choose one</option>
              {serviceOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errorText("service")}
          </div>

          <fieldset className="sm:col-span-2" aria-describedby={errors.contactMethod ? "appointment-contactMethod-error" : undefined}>
            <legend className="field-label">How should the clinic contact you?</legend>
            <div className="flex flex-wrap gap-2">
              {contactMethods.map((method) => (
                <label
                  key={method}
                  className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-white/80 px-4 text-[0.95rem] transition-colors duration-150 has-[:checked]:border-forest has-[:checked]:bg-forest has-[:checked]:text-ivory has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest"
                >
                  <input type="radio" name="contactMethod" value={method} checked={form.contactMethod === method} onChange={update} className="sr-only" />
                  {method}
                </label>
              ))}
            </div>
            {errorText("contactMethod")}
          </fieldset>

          <div className="sm:col-span-2">
            <label htmlFor="appointment-message" className="field-label">
              Anything we should know? <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea {...fieldProps("message")} className="field min-h-28 resize-y" rows={4} maxLength={messageLimit} placeholder="For example, a preferred time of day. Please don't include detailed medical history here." />
            {errorText("message")}
          </div>

          {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="appointment-website">Website</label>
            <input id="appointment-website" name="website" value={form.website} onChange={update} tabIndex={-1} autoComplete="off" />
          </div>

          <div className="sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
              {status === "sending" ? "Sending…" : "Send appointment request"}
              {status !== "sending" && <ArrowRight className="arrow" size={17} aria-hidden="true" />}
            </button>
            <p className="mt-4 text-[0.85rem] leading-relaxed text-muted">
              Sending this form requests an appointment; it doesn&rsquo;t book one. Your details are used only to
              arrange your visit. See our <a href="/privacy" className="underline">privacy policy</a>.
            </p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
