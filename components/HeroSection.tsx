import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title">Kvas, salo and halva on State Street.</h1>
        <p className="lead hero__lead">
          Erie&apos;s Ukrainian grocery, with goods from across the
          post-Soviet countries.
        </p>
        <div className="hero__actions">
          <Link href="/catalog" className="btn">
            Visit our catalog
          </Link>
          <a
            href="https://maps.google.com/?q=1016+State+St+Erie+PA+16501"
            target="_blank"
            rel="noopener noreferrer"
            className="link-under"
          >
            Get directions
          </a>
        </div>
      </div>

      <div className="hero__field">
        <figure className="hero__photo">
          <img
            src="/images/hero.webp"
            alt="The Storbes Market storefront: a black facade with the gold sign, and the windows lettered Storbes market and Coffee"
            width={1044}
            height={1064}
            fetchPriority="high"
          />
          <figcaption>1016 State Street, Erie, PA 16501</figcaption>
        </figure>
      </div>
    </section>
  );
}
