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
    <main id="main">
      {/* Page head */}
      <section className="page-head" aria-labelledby="contact-title">
        <div className="container">
          <h1 id="contact-title">Contact us</h1>
          <p className="lead">We&apos;d love to hear from you.</p>
        </div>
      </section>

      {/* The facts beside the form */}
      <section className="container contact" aria-label="Find us and send a message">
        <div>
          <h2>Find us</h2>
          <dl className="facts">
            <div>
              <dt>Address</dt>
              <dd>
                <address>
                  1016 State St, Erie, PA 16501
                </address>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+18143150651" className="text-link">
                  (814) 315-0651
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:info@storbesmarket.com" className="text-link">
                  info@storbesmarket.com
                </a>
              </dd>
            </div>
          </dl>

          <h2>Hours</h2>
          <dl className="facts facts--hours">
            <div>
              <dt>Monday to Saturday</dt>
              <dd>10:00 AM to 8:00 PM</dd>
            </div>
            <div>
              <dt>Sunday</dt>
              <dd>11:00 AM to 8:00 PM</dd>
            </div>
          </dl>
        </div>

        <div className="well">
          <h2>Send a message</h2>
          <ContactForm />
        </div>

        <MapEmbed />
      </section>
    </main>
  );
}
