import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Storbes Market LLC — Erie's local Ukrainian grocery store carrying authentic products from Ukraine and post-Soviet countries.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Page header */}
      <section className="bg-dark-bg py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl lg:text-5xl font-bold text-gold">
            About Storbes Market
          </h1>
          <p className="text-gray-400 mt-3 text-lg">
            A little piece of home in Erie, Pennsylvania.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Text */}
            <div>
              {/* PLACEHOLDER: about page content — owner should review and personalize this text */}
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                Storbes Market started with a simple idea: Erie deserves a real
                Eastern European grocery store. One where you can walk in and
                find the foods you grew up on — or discover something completely
                new that you never knew you were missing.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We specialize in Ukrainian products and carry a wide range of
                goods from across post-Soviet countries. Our shelves hold
                everything from traditional fermented drinks like Kvas and
                Tarhun to rich confections like Halva and glazed Syrki, to
                everyday staples like Tvorog, Pelmeni, and Varenyky. If
                you&apos;re looking for Doctor&apos;s Sausage or a good piece
                of Salo, you&apos;ve come to the right place.
              </p>
              <p className="text-gray-600 leading-relaxed mb-10">
                We&apos;re proud to be part of the Erie community and to serve
                customers who are looking for a taste of home — as well as those
                who are just curious about what Eastern European food is all
                about. Stop in, have a look around, and say hello. We&apos;d
                love to help you find something new.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-dark-bg text-white px-8 py-3.5 text-sm font-medium uppercase tracking-wider transition-all duration-200 hover:bg-gold hover:text-dark-bg"
              >
                Come Visit Us
              </Link>
            </div>

            {/* Store interior image */}
            <div>
              <img
                src="/images/store-interior.jpg"
                alt="Inside Storbes Market — Ukrainian grocery store in Erie, PA"
                className="w-full rounded-lg shadow-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values strip */}
      <section className="py-14 marble-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-3">🇺🇦</div>
              <h3 className="font-heading text-lg font-semibold text-body-text mb-2">
                Authentic Products
              </h3>
              <p className="text-sm text-gray-500">
                Sourced directly from Ukrainian and Eastern European suppliers.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-3">🏘️</div>
              <h3 className="font-heading text-lg font-semibold text-body-text mb-2">
                Local Erie Business
              </h3>
              <p className="text-sm text-gray-500">
                Proudly serving the Erie community since we opened our doors.
              </p>
            </div>
            <div>
              <div className="text-4xl mb-3">🛒</div>
              <h3 className="font-heading text-lg font-semibold text-body-text mb-2">
                Wide Selection
              </h3>
              <p className="text-sm text-gray-500">
                Drinks, sweets, deli meats, cheeses, seafood, and so much more.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
