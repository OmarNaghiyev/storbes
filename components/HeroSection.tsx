import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="text-gold font-medium text-sm uppercase tracking-widest mb-4">
              Ukrainian Grocery · Erie, PA
            </p>
            <h1 className="font-heading text-5xl lg:text-6xl font-bold text-body-text leading-tight mb-6">
              A Taste of
              <br />
              <span className="text-gold">Eastern Europe</span>
              <br />
              Right Here in Erie
            </h1>
            <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
              Storbes Market is Erie&apos;s destination for authentic Ukrainian
              groceries and products from across post-Soviet countries — from
              traditional sweets and drinks to hearty deli meats and imported
              cheeses.
            </p>
            <Link
              href="/catalog"
              className="inline-block bg-dark-bg text-white px-8 py-3.5 text-sm font-medium uppercase tracking-wider transition-all duration-200 hover:bg-gold hover:text-dark-bg"
            >
              Visit Our Catalog
            </Link>
          </div>

          {/* Hero image */}
          <div className="lg:order-last">
            <img
              src="/images/hero.jpg"
              alt="Storbes Market — Ukrainian grocery store in Erie, PA"
              className="w-full h-full object-cover rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
