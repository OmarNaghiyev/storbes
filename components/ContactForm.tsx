"use client";

import { useState, useMemo } from "react";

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

export default function ContactForm() {
  const math = useMemo(() => generateMathQuestion(), []);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    captcha: "",
    honeypot: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Honeypot check — bots fill hidden fields, humans don't
    if (form.honeypot) return;

    // Math CAPTCHA check
    if (parseInt(form.captcha, 10) !== math.answer) {
      setCaptchaError(true);
      return;
    }

    // TODO: wire up form submission to email service or API when backend is added
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-6 h-6 text-gold"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <p className="font-heading text-xl text-body-text font-semibold mb-2">
          Thank you for reaching out!
        </p>
        <p className="text-gray-500 text-sm">
          We&apos;ll be in touch soon. You can also give us a call at{" "}
          <a href="tel:+18143150651" className="text-gold hover:underline">
            (814) 315-0651
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot — hidden from real users, bots fill it automatically */}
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

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Name <span className="text-red-400">*</span>
        </label>
        <input
          id="name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
          placeholder="Your name"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Email <span className="text-red-400">*</span>
        </label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Message <span className="text-red-400">*</span>
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"
          placeholder="How can we help you?"
        />
      </div>

      {/* Math CAPTCHA */}
      <div>
        <label
          htmlFor="captcha"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Quick check: What is <strong>{math.question}</strong>?{" "}
          <span className="text-red-400">*</span>
        </label>
        <input
          id="captcha"
          type="number"
          required
          value={form.captcha}
          onChange={(e) => {
            setForm({ ...form, captcha: e.target.value });
            setCaptchaError(false);
          }}
          className={`w-32 px-4 py-2.5 border rounded-md text-sm bg-white focus:outline-none focus:ring-1 transition-colors ${
            captchaError
              ? "border-red-400 focus:border-red-400 focus:ring-red-400"
              : "border-gray-200 focus:border-gold focus:ring-gold"
          }`}
          placeholder="?"
          autoComplete="off"
        />
        {captchaError && (
          <p className="text-red-500 text-xs mt-1.5">
            Incorrect answer — please try again.
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-dark-bg text-white py-3.5 px-6 text-sm font-medium uppercase tracking-wider rounded-md transition-all duration-200 hover:bg-gold hover:text-dark-bg"
      >
        Send Message
      </button>
    </form>
  );
}
