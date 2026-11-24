import Section from './Section';
import { beforeAfter as d } from '@/data/site';

export default function BeforeAfter() {
  return (
    <Section id="comparativo" title={d.title}>
      <div className="grid grid-cols-2 gap-x-3 gap-y-2 max-w-4xl">
        <p className="font-bold text-navy/60">Sem a SmL Comex</p>
        <p className="font-bold text-gold-dark">Com a SmL Comex</p>
        {d.rows.map(([before, after]) => (
          <div key={before} className="contents">
            <p className="bg-sand p-4 text-navy/75">{before}</p>
            <p className="bg-navy p-4 font-semibold text-gold">{after}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-navy/80">{d.footer}</p>
      <p className="mt-4 font-display text-xl text-gold-dark">{d.closing}</p>
    </Section>
  );
}
