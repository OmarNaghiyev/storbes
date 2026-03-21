import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";

export const metadata: Metadata = {
  title: "Home | Storbes Market",
  description:
    "Your local Ukrainian grocery store in Erie, PA. Drinks, sweets, deli meats, cheeses, seafood, and more from Ukraine and post-Soviet countries.",
};

const featuredCategories = [
  {
    name: "Drinks",
    emoji: "🥤",
    description: "Kvas, Tarhun, and other traditional beverages",
    href: "/catalog",
  },
  {
    name: "Sweets",
    emoji: "🍬",
    description: "Halva, Syrki, and classic Eastern European treats",
    href: "/catalog",
  },
  {
    name: "Deli Meats",
    emoji: "🥩",
    description: "Salo, Doctor's Sausage, and cured specialties",
    href: "/catalog",
  },
  {
    name: "Dairy & Cheese",
    emoji: "🧀",
    description: "Tvorog, Ryazhenka, and condensed milk",
    href: "/catalog",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <HeroSection />

      {/* About Preview */}
      <section className="py-16 marble-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-body-text mb-5">
              More Than a Grocery Store
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Storbes Market has been bringing the flavors of Ukraine and
              Eastern Europe to Erie, PA. Whether you grew up eating these foods
              or are discovering them for the first time, our shelves have
              something for you.
            </p>
            <p className="text-gray-600 leading-relaxed mb-7">
              We carry a wide selection of hard-to-find products — from
              traditional fermented drinks and artisan sweets to fresh deli
              meats and imported cheeses — all sourced to bring you the real
              thing.
            </p>
            <Link
              href="/about"
              className="text-gold font-medium text-sm uppercase tracking-wider hover:underline underline-offset-4 transition-colors"
            >
              Learn More →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-body-text mb-3">
            Browse by Category
          </h2>
          <p className="text-gray-500 mb-10">Explore what we have in store.</p>
          {/* PLACEHOLDER: category images — replace emoji placeholders with actual photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((cat) => (
              <CategoryCard key={cat.name} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-16 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Address & CTA */}
            <div>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-gold mb-6">
                Come Find Us
              </h2>
              <address className="not-italic text-gray-300 space-y-3 mb-8">
                <p className="flex items-start gap-3">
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
                  <span>1016 State St, Erie, PA 16501</span>
                </p>
                <p className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-gold shrink-0"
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
                  <a
                    href="tel:+18143150651"
                    className="hover:text-gold transition-colors"
                  >
                    (814) 315-0651
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-gold shrink-0"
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
                  <a
                    href="mailto:info@storbesmarket.com"
                    className="hover:text-gold transition-colors text-sm"
                  >
                    info@storbesmarket.com
                  </a>
                </p>
              </address>
              <a
                href="https://maps.google.com/?q=1016+State+St+Erie+PA+16501"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-gold text-gold px-6 py-3 text-sm font-medium uppercase tracking-wider transition-all duration-200 hover:bg-gold hover:text-dark-bg"
              >
                Get Directions
              </a>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-heading text-2xl font-semibold text-white mb-5">
                Hours of Operation
              </h3>
              <dl className="text-gray-300 space-y-4">
                <div className="flex justify-between items-center border-b border-gray-700 pb-4">
                  <dt className="font-medium">Monday – Saturday</dt>
                  <dd className="text-gold">10:00 AM – 8:00 PM</dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="font-medium">Sunday</dt>
                  <dd className="text-gold">11:00 AM – 8:00 PM</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
