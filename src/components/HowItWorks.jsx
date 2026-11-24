import Section from './Section';
import { steps } from '@/data/site';

// Aqui a numeração faz sentido: é uma sequência real de passos.
export default function HowItWorks() {
  return (
    <Section id="como-funciona" dark title={steps.title}>
      <ol className="grid gap-8 md:grid-cols-4">
        {steps.items.map((text, i) => (
          <li key={text} className="flex gap-4 md:flex-col">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold font-display text-xl font-bold text-navy">{i + 1}</span>
            <p className="text-cream/90">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
