"use client";

import { useState, useSyncExternalStore } from "react";

interface FormState {
  name: string;
  email: string;
  message: string;
  captcha: string;
  honeypot: string;
}

function generateMathQuestion() {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  return { question: `${a} + ${b}`, answer: a + b };
}

// The question is made once, in the browser only. Made during render it came out
// different on the server and in the browser, and React threw a hydration error.
let clientMath: ReturnType<typeof generateMathQuestion> | null = null;
const subscribe = () => () => {};
const getClientMath = () => (clientMath ??= generateMathQuestion());
const getServerMath = () => null;

// TODO: set the form endpoint (Formspree, Resend, a Vercel function) to send
// messages straight to the inbox. Until then the form says plainly that nothing
// was sent and hands the message to the visitor's own email app.
const FORM_ENDPOINT: string = "";

export default function ContactForm() {
  const math = useSyncExternalStore(subscribe, getClientMath, getServerMath);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    captcha: "",
    honeypot: "",
  });
  const [captchaError, setCaptchaError] = useState(false);
  const [status, setStatus] = useState<"idle" | "not-sent" | "sending" | "sent" | "failed">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Honeypot check: bots fill hidden fields, humans don't
    if (form.honeypot) return;

    // Math CAPTCHA check
    if (!math || parseInt(form.captcha, 10) !== math.answer) {
      setCaptchaError(true);
      document.getElementById("captcha")?.focus();
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus("not-sent");
      return;
    }

    setStatus("sending");
    fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(e.currentTarget),
    })
      .then((r) => setStatus(r.ok ? "sent" : "failed"))
      .catch(() => setStatus("failed"));
  }

  const mailto = `mailto:info@storbesmarket.com?subject=${encodeURIComponent(
    `Message from ${form.name || "the website"}`
  )}&body=${encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="form"
      data-endpoint={FORM_ENDPOINT}
    >
      {/* Honeypot: hidden from real users, bots fill it automatically */}
      <div style={{ display: "none" }} aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
        />
      </div>

      <div className="field">
        <label htmlFor="name">
          Name <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div className="field">
        <label htmlFor="email">
          Email <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      </div>

      <div className="field">
        <label htmlFor="message">
          Message <span className="req" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>

      {/* Math CAPTCHA */}
      <div className="field field--short">
        <label htmlFor="captcha">
          Quick check: what is {math ? math.question : "the sum"}?{" "}
          <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="captcha"
          name="captcha"
          type="number"
          inputMode="numeric"
          required
          value={form.captcha}
          onChange={(e) => {
            setForm({ ...form, captcha: e.target.value });
            setCaptchaError(false);
          }}
          aria-invalid={captchaError}
          aria-describedby="captcha-help"
          autoComplete="off"
        />
        <p className="field__help" id="captcha-help" aria-live="polite">
          {captchaError ? "That answer is not right. Try the sum again." : ""}
        </p>
      </div>

      <button
        type="submit"
        className="btn"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
      >
        Send message
      </button>

      <p className="form__note" aria-live="polite">
        {status === "sent" && "Thank you. Your message reached us, and we will write back soon."}
        {status === "failed" && "That did not go through. Try again in a minute, or call us."}
        {status === "not-sent" && (
          <>
            Nothing was sent: this form is not connected to our inbox yet.{" "}
            <a href={mailto} className="text-link">
              Send it from your email app
            </a>{" "}
            or call us at{" "}
            <a href="tel:+18143150651" className="text-link">
              (814) 315-0651
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
