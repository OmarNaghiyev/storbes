import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Storbes Market LLC, Erie's local Ukrainian grocery store carrying authentic products from Ukraine and post-Soviet countries.",
};

const values = [
  {
    title: "Authentic products",
    text: "Sourced directly from Ukrainian and Eastern European suppliers.",
  },
  {
    title: "Local Erie business",
    text: "Proudly serving the Erie community since we opened our doors.",
  },
  {
    title: "Wide selection",
    text: "Drinks, sweets, deli meats, cheeses, seafood, and so much more.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      {/* Page head beside the room itself */}
      <section className="container about-hero" aria-labelledby="about-title">
        <div>
          <h1 id="about-title">About Storbes Market</h1>
          <p className="lead">A little piece of home in Erie, Pennsylvania.</p>
        </div>
        <figure className="photo">
          <img
            src="/images/store-interior.webp"
            alt="Inside Storbes Market, the Ukrainian grocery store in Erie, PA"
            width={750}
            height={1000}
            fetchPriority="high"
          />
        </figure>
      </section>

      {/* The story */}
      {/* PLACEHOLDER: about page content — owner should review and personalize this text */}
      <section className="section story" aria-label="Our story">
        <div className="container">
          <p className="statement">
            Storbes Market started with a simple idea: Erie deserves a real
            Eastern European grocery store.
          </p>
          <div className="story__cols">
            <p>
              One where you can walk in and find the foods you grew up on, or
              discover something completely new that you never knew you were
              missing.
            </p>
            <p>
              We specialize in Ukrainian products and carry a wide range of
              goods from across post-Soviet countries. Our shelves hold
              everything from traditional fermented drinks like Kvas and Tarhun
              to rich confections like Halva and glazed Syrki, to everyday
              staples like Tvorog, Pelmeni, and Varenyky. If you&apos;re looking
              for Doctor&apos;s Sausage or a good piece of Salo, you&apos;ve
              come to the right place.
            </p>
            <p>
              We&apos;re proud to be part of the Erie community and to serve
              customers who are looking for a taste of home, as well as those
              who are just curious about what Eastern European food is all
              about. Stop in, have a look around, and say hello. We&apos;d love
              to help you find something new.
            </p>
          </div>
        </div>
      </section>

      {/* The shop itself */}
      <section className="container" aria-label="Inside the shop">
        <div className="pair">
          <figure>
            <img
              src="/images/store/main-aisle.webp"
              alt="The main aisle of Storbes Market, from the register toward the back, with drinks fridges and shelves on both sides"
              width={1500}
              height={2000}
              loading="lazy"
            />
            <figcaption>The main aisle</figcaption>
          </figure>
          <figure>
            <img
              src="/images/store/deli-counter.webp"
              alt="The deli counter: a glass case of sausages, cheeses and smoked meats"
              width={2000}
              height={1500}
              loading="lazy"
            />
            <figcaption>The deli counter</figcaption>
          </figure>
        </div>
      </section>

      {/* What the shop holds to */}
      <section className="section section--s" aria-labelledby="values-title">
        <div className="container">
          <h2 id="values-title" className="visually-hidden">
            What we stand for
          </h2>
          <ul className="rows">
            {values.map((v) => (
              <li key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The visit, on the gold */}
      <section className="section band-gold" aria-labelledby="visit-title">
        <div className="container band-gold__inner">
          <h2 id="visit-title">1016 State St, Erie, PA 16501</h2>
          <div className="band-gold__aside">
            <p>Monday to Saturday 10 AM to 8 PM, Sunday 11 AM to 8 PM.</p>
            <Link href="/contact" className="btn btn--ink">
              Come visit us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
