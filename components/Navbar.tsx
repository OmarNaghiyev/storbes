"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const directionsUrl = "https://maps.google.com/?q=1016+State+St+Erie+PA+16501";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav" aria-label="Main">
      <div className="container nav__inner">
        {/* The logo already carries the store name */}
        <Link href="/" className="nav__logo" aria-label="Storbes Market, home">
          <img
            src="/images/logo-trim.webp"
            alt=""
            width={234}
            height={240}
          />
        </Link>

        <ul className="nav__links">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="nav__link"
                aria-current={pathname === href ? "page" : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          className="nav__visit"
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>1016 State St, Erie</strong>
          <span>Open seven days a week</span>
        </a>

        <button
          type="button"
          className="nav__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="nav__menu" id="nav-menu">
          <ul className="container">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="nav__link"
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                className="nav__link whitespace-nowrap"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions to 1016 State St
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
