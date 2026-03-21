import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import MapEmbed from "@/components/MapEmbed";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Storbes Market LLC. Visit us at 1016 State St, Erie, PA 16501, call (814) 315-0651, or send us a message.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      {/* Page header */}
      <section className="bg-dark-bg py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl lg:text-5xl font-bold text-gold">
            Contact Us
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact info + map */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-body-text mb-7">
                Find Us
              </h2>

              <address className="not-italic space-y-5 text-gray-600 mb-8">
                {/* Address */}
                <div className="flex gap-4">
                  <svg
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <div>
                    <p className="font-medium text-body-text">Address</p>
                    <p>1016 State St, Erie, PA 16501</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <svg
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <div>
                    <p className="font-medium text-body-text">Phone</p>
                    <a
                      href="tel:+18143150651"
                      className="text-gold hover:underline underline-offset-2"
                    >
                      (814) 315-0651
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <svg
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div>
                    <p className="font-medium text-body-text">Email</p>
                    <a
                      href="mailto:info@storbesmarket.com"
                      className="text-gold hover:underline underline-offset-2"
                    >
                      info@storbesmarket.com
                    </a>
                  </div>
                </div>
              </address>

              {/* Hours */}
              <div className="mb-8">
                <h3 className="font-heading text-xl font-bold text-body-text mb-4">
                  Hours
                </h3>
                <dl className="text-gray-600 space-y-3">
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <dt>Monday – Saturday</dt>
                    <dd className="font-medium text-body-text">
                      10:00 AM – 8:00 PM
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Sunday</dt>
                    <dd className="font-medium text-body-text">
                      11:00 AM – 8:00 PM
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Map */}
              <MapEmbed />
            </div>

            {/* Contact form */}
            <div>
              <h2 className="font-heading text-2xl font-bold text-body-text mb-7">
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
