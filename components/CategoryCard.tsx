import Link from "next/link";

interface CategoryCardProps {
  name: string;
  /** Names from the shelf in this category, as they read on the packet */
  local: string;
  description: string;
  href: string;
}

/** One row of the shelf list: the category, its names in Cyrillic, one line. */
export default function CategoryCard({
  name,
  local,
  description,
  href,
}: CategoryCardProps) {
  return (
    <li>
      <Link href={href} className="shelf__row">
        <span className="shelf__name">{name}</span>
        <span className="shelf__local cyr" lang="ru">
          {local}
        </span>
        <span className="shelf__desc">{description}</span>
      </Link>
    </li>
  );
}
