import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  items: { name: string; url: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-cream/80">
        {items.map((item, idx) => {
          const last = idx === items.length - 1;
          return (
            <li key={item.url} className="flex items-center gap-2">
              {last ? (
                <span className="text-gold font-semibold" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={item.url} className="hover:text-gold transition-colors">
                  {item.name}
                </Link>
              )}
              {!last && <ChevronRight className="w-4 h-4 text-cream/50" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
