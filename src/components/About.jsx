import Section from './Section';
import { about } from '@/data/site';

export default function About() {
  return (
    <Section id="sobre" title={about.title}>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-xl font-semibold leading-relaxed">{about.lead}</p>
          <p className="mt-6 text-navy/75 leading-relaxed">{about.text}</p>
        </div>
        <div className="space-y-4">
          <div className="border-l-4 border-gold bg-sand p-6">
            <h3 className="font-bold text-gold-dark">Missão</h3>
            <p className="mt-2">{about.mission}</p>
          </div>
          <div className="border-l-4 border-gold bg-sand p-6">
            <h3 className="font-bold text-gold-dark">Nosso compromisso</h3>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              {about.commitments.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-8 bg-navy p-6 text-cream">
        <h3 className="font-bold text-gold">Diferencial</h3>
        <p className="mt-2">{about.differential}</p>
      </div>
    </Section>
  );
}
