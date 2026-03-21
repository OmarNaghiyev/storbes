import Link from "next/link";

interface CategoryCardProps {
  name: string;
  emoji: string;
  description: string;
  href: string;
}

export default function CategoryCard({
  name,
  emoji,
  description,
  href,
}: CategoryCardProps) {
  return (
    <Link href={href} className="group block">
      <div className="overflow-hidden rounded-lg shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        {/* PLACEHOLDER: category image — replace this div with an actual photo */}
        <div
          className="aspect-[4/3] bg-amber-50 flex flex-col items-center justify-center"
          aria-label={`${name} category image - placeholder`}
        >
          <span
            className="text-6xl transition-transform duration-300 group-hover:scale-110"
            role="img"
            aria-label={name}
          >
            {emoji}
          </span>
        </div>
        <div className="p-4 bg-white">
          <h3 className="font-heading text-lg font-semibold text-body-text group-hover:text-gold transition-colors duration-200">
            {name}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
      </div>
    </Link>
  );
}
