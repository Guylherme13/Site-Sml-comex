// Moldura reutilizável de seção: define fundo (claro/escuro), largura e título.
export default function Section({ id, dark = false, title, intro, children }) {
  return (
    <section id={id} className={`${dark ? 'bg-navy text-cream' : 'bg-cream text-navy'} py-20`}>
      <div className="mx-auto max-w-6xl px-6">
        {title && (
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-3xl leading-tight">{title}</h2>
        )}
        <div className="mt-4 h-1 w-24 bg-gold" />
        {intro && <p className={`mt-6 max-w-2xl ${dark ? 'text-cream/80' : 'text-navy/70'}`}>{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
