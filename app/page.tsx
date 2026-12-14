import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Home | Storbes Market",
  description:
    "Your local Ukrainian grocery store in Erie, PA. Drinks, sweets, deli meats, cheeses, seafood, and more from Ukraine and post-Soviet countries.",
};

const featuredCategories = [
  {
    name: "Drinks",
    description: "Kvas, Tarhun, and other traditional beverages",
    href: "/catalog",
  },
  {
    name: "Sweets",
    description: "Halva, Syrki, and classic Eastern European treats",
    href: "/catalog",
  },
  {
    name: "Deli Meats",
    description: "Salo, Doctor's Sausage, and cured specialties",
    href: "/catalog",
  },
  {
    name: "Dairy & Cheese",
    description: "Tvorog, Ryazhenka, and condensed milk",
    href: "/catalog",
  },
];

/** The Cyrillic names of the first two products the catalog lists in a category. */
function localNames(category: string) {
  return products
    .filter((p) => p.category === category)
    .slice(0, 2)
    .map((p) => p.nameLocal)
    .join(", ");
}

export default function HomePage() {
  return (
    <main id="main">
      <HeroSection />

      {/* The shelves, read like the back of a jar */}
      <section className="section" aria-labelledby="shelves-title">
        <div className="container">
          <div className="head-split">
            <h2 id="shelves-title">Browse by category</h2>
            <p className="lead">Explore what we have in store.</p>
          </div>
          <ul className="shelf">
            {featuredCategories.map((cat) => (
              <CategoryCard
                key={cat.name}
                {...cat}
                local={localNames(cat.name)}
              />
            ))}
          </ul>
        </div>
      </section>

      {/* About preview */}
      <section className="section section--s" aria-labelledby="more-title">
        <div className="container split">
          <figure className="photo">
            <img
              src="/images/store-interior.jpg"
              alt="Inside Storbes Market: drinks fridges along the left wall, snack racks and a shopping cart in the aisle"
              width={750}
              height={1000}
              loading="lazy"
            />
          </figure>
          <div className="split__text">
            <h2 id="more-title">More than a grocery store</h2>
            <p>
              Storbes Market has been bringing the flavors of Ukraine and
              Eastern Europe to Erie, PA. Whether you grew up eating these foods
              or are discovering them for the first time, our shelves have
              something for you.
            </p>
            <p>
              We carry a wide selection of hard-to-find products, from
              traditional fermented drinks and artisan sweets to fresh deli
              meats and imported cheeses, all sourced to bring you the real
              thing.
            </p>
            <Link href="/about" className="link-under">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      {/* Location & hours, on the black of the facade */}
      <section className="section band-ink" aria-labelledby="find-title">
        <div className="container visit">
          <div>
            <h2 id="find-title">Come find us</h2>
            <address className="visit__address">
              1016 State St, Erie, PA 16501
            </address>
            <p className="visit__contact">
              <a href="tel:+18143150651" className="text-link">
                (814) 315-0651
              </a>
              <a href="mailto:info@storbesmarket.com" className="text-link">
                info@storbesmarket.com
              </a>
            </p>
            <a
              href="https://maps.google.com/?q=1016+State+St+Erie+PA+16501"
              target="_blank"
              rel="noopener noreferrer"
              className="link-under"
            >
              Get directions
            </a>
          </div>

          <div>
            <h3>Hours of operation</h3>
            <dl className="hours">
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
        </div>
      </section>
    </main>
  );
}
