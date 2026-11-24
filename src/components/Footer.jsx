import { contact } from '@/data/site';

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-gold/20 py-8 text-sm text-cream/80">
      <div className="mx-auto max-w-6xl px-6 flex flex-col gap-2 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} SmL Comex · {contact.city}</p>
        <p><a href={`mailto:${contact.email}`} className="hover:text-gold">{contact.email}</a></p>
      </div>
    </footer>
  );
}
