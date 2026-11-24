import Section from './Section';
import { problems } from '@/data/site';

export default function Problems() {
  return (
    <Section id="problemas" title={problems.title} intro={problems.intro}>
      <ul className="space-y-3">
        {problems.items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8 border-l-4 border-gold bg-sand p-5">
            <div className="flex items-center gap-4 md:w-1/3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-gold"><Icon size={20} /></span>
              <h3 className="font-bold">{title}</h3>
            </div>
            <p className="text-navy/75">{text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 bg-navy p-5 text-cream">{problems.footer}</p>
    </Section>
  );
}
