import Section from './Section';
import { services } from '@/data/site';

export default function Services() {
  return (
    <Section id="servicos" dark title={services.title} intro={services.intro}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="border-l-4 border-gold bg-navy-light p-6">
            <div className="flex items-center gap-3 text-gold">
              <Icon size={22} />
              <h3 className="font-bold">{title}</h3>
            </div>
            <p className="mt-3 text-cream/85">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
