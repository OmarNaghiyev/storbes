import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import { products, categorySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "Home | Storbes Market",
  description:
    "Your local Ukrainian grocery store in Erie, PA. Drinks, sweets, deli meats, cheeses, seafood, and more from Ukraine and post-Soviet countries.",
};

const featuredCategories = [
  {
    name: "Drinks",
    description: "Kvass, tarragon lemonade and mineral water",
  },
  {
    name: "Sweets",
    description: "Halva, zefir, pastila and chocolate",
  },
  {
    name: "Deli Meats",
    description: "Salo, kielbasa and smoked meats",
  },
  {
    name: "Dairy & Cheese",
    description: "Kefir, tvorog, ryazhenka and condensed milk",
  },
  {
    name: "Seafood",
    description: "Dried fish, sprats, herring and caviar",
  },
  {
    name: "Pantry",
    description: "Grains, pickles, noodles, seasonings and oils",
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
                href={`/catalog#${categorySlug(cat.name)}`}
                local={localNames(cat.name)}
              />
            ))}
          </ul>
          <p className="more">
            <Link href="/catalog" className="link-under">
              See everything in the catalog
            </Link>
          </p>
        </div>
      </section>

      {/* The counter: hot dogs and coffee made on the spot */}
      <section className="section section--s" aria-labelledby="counter-title">
        <div className="container split split--flip">
          <div className="split__text">
            <h2 id="counter-title">Hot dogs and coffee, made while you wait</h2>
            <p>
              Along with the shelves, we have a counter. We make French hot dogs
              to order, and coffee hot or iced, with syrups if you like it
              flavored.
            </p>
            <Link href="/catalog#hot-dogs-and-coffee" className="link-under">
              See the counter
            </Link>
          </div>
          <figure className="photo">
            <img
              src="/images/catalog/french-hot-dog-and-coffee-sign.webp"
              alt="The French Hot Dog and Coffee sign at Storbes Market"
              width={1050}
              height={1400}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* About preview */}
      <section className="section section--s" aria-labelledby="more-title">
        <div className="container split">
          <figure className="photo">
            <img
              src="/images/store-interior.webp"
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
