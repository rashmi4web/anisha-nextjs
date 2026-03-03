// components/site/Breadcrumbs.tsx
import Link from "next/link";

export type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb mb-3">
        <li className="breadcrumb-item">
          <Link href="/" className="text-decoration-none">Home</Link>
        </li>

        {items.map((c, i) => (
          <li
            key={i}
            className={`breadcrumb-item ${i === items.length - 1 ? "active" : ""}`}
            aria-current={i === items.length - 1 ? "page" : undefined}
          >
            {c.href && i !== items.length - 1 ? (
              <Link href={c.href} className="text-decoration-none">{c.label}</Link>
            ) : (
              c.label
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
