import { Check } from 'lucide-react';
import Section from './Section';
import { plans, whatsappLink } from '@/data/site';

export default function Plans() {
  return (
    <Section id="planos" title={plans.title} intro={plans.intro}>
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.items.map((p) => (
          <article key={p.name} className={`flex flex-col border-t-8 border-gold p-7 ${p.highlight ? 'bg-navy text-cream' : 'bg-sand text-navy'}`}>
            <p className="text-sm text-gold-dark">{p.tag}</p>
            <h3 className={`font-display text-2xl font-bold ${p.highlight ? 'text-gold' : ''}`}>{p.name}</h3>
            <p className="mt-3 text-3xl font-bold">{p.price}<span className="text-base font-normal">/mês</span></p>
            <p className="mt-1 text-sm italic opacity-75">{p.limit}</p>
            {p.extra && <p className="mt-5 font-semibold">{p.extra}</p>}
            <ul className={`${p.extra ? 'mt-2' : 'mt-5'} space-y-2 flex-1`}>
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-gold-dark" />{f}</li>
              ))}
            </ul>
            <a href={whatsappLink(`Olá! Tenho interesse no plano ${p.name}.`)} target="_blank" rel="noopener noreferrer"
               className={`mt-8 rounded px-5 py-3 text-center font-semibold ${p.highlight ? 'bg-gold text-navy hover:bg-cream' : 'bg-navy text-cream hover:bg-navy-light'}`}>
              Quero o {p.name}
            </a>
          </article>
        ))}
      </div>
      <div className="mt-10">
        <h3 className="font-bold">Serviços adicionais</h3>
        <dl className="mt-3 grid gap-3 md:grid-cols-3">
          {plans.extras.map((e) => (
            <div key={e.name} className="flex justify-between gap-4 border-b border-gold pb-2">
              <dt>{e.name}</dt><dd className="font-bold">{e.price}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
