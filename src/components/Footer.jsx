import { Instagram } from 'lucide-react';
import { contact } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-navy py-8 text-sm text-cream/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} SmL Comex · {contact.city}</p>

        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
          <a
            href={`https://instagram.com/${contact.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-gold"
          >
            <Instagram size={16} aria-hidden="true" />
            @{contact.instagram}
          </a>

          <a
            href={`mailto:${contact.email}`}
            className="transition-colors hover:text-gold"
          >
            {contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}