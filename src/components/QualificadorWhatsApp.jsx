'use client';

import { useState } from 'react';
import { whatsappLink } from '@/data/site';

// ---- QUALIFICADOR DE WHATSAPP ----
// Tres perguntas, sem backend. As respostas viram o texto da mensagem.
// Para mudar as perguntas ou as opcoes, edite o array ETAPAS.

const ETAPAS = [
    {
        id: 'perfil',
        campo: 'Perfil',
        pergunta: 'Onde a sua empresa está hoje?',
        opcoes: ['Já exporto', 'Vou começar a exportar'],
    },
    {
        id: 'desafio',
        campo: 'Principal desafio',
        pergunta: 'O que mais trava a operação hoje?',
        opcoes: [
            'Prazos e documentos',
            'Falta de acompanhamento',
            'Custo do frete',
            'Ainda não sei por onde começar',
        ],
    },
    {
        id: 'prazo',
        campo: 'Embarque previsto',
        pergunta: 'Tem embarque previsto para quando?',
        opcoes: [
            'Nos próximos 30 dias',
            'Em até 3 meses',
            'Sem data definida',
            'Ainda estou pesquisando',
        ],
    },
];

function linkWhatsApp(texto) {
    const base = whatsappLink();
    const separador = base.includes('?') ? '&' : '?';
    return `${base}${separador}text=${encodeURIComponent(texto)}`;
}

function montarResumo(respostas) {
    const linhas = ['Olá, Samuel. Vim pelo site da SmL Comex.'];

    ETAPAS.forEach((etapa) => {
        if (respostas[etapa.id]) {
            linhas.push(`${etapa.campo}: ${respostas[etapa.id]}`);
        }
    });

    return linhas.join('\n');
}

export default function QualificadorWhatsApp() {
    const [indice, setIndice] = useState(0);
    const [respostas, setRespostas] = useState({});

    const concluido = indice >= ETAPAS.length;
    const etapa = concluido ? null : ETAPAS[indice];
    const resumo = montarResumo(respostas);

    function responder(opcao) {
        setRespostas((atual) => ({ ...atual, [etapa.id]: opcao }));
        setIndice(indice + 1);
    }

    function pular() {
        setIndice(indice + 1);
    }

    function voltar() {
        setIndice(Math.max(0, indice - 1));
    }

    function recomecar() {
        setRespostas({});
        setIndice(0);
    }

    return (
        <div className="mt-10 rounded-2xl border border-gold/25 bg-cream/[0.04] p-6 md:p-8">
            {!concluido ? (
                <>
                    <div className="flex items-center gap-2" aria-hidden="true">
                        {ETAPAS.map((e, i) => (
                            <span
                                key={e.id}
                                className={`h-1 flex-1 rounded-full ${i <= indice ? 'bg-gold' : 'bg-cream/15'
                                    }`}
                            />
                        ))}
                    </div>

                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-cream/45">
                        Pergunta {indice + 1} de {ETAPAS.length}
                    </p>

                    <p
                        style={{ textTransform: 'none' }}
                        className="mt-2 font-display text-lg font-bold leading-snug text-cream md:text-xl"
                    >
                        {etapa.pergunta}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {etapa.opcoes.map((opcao) => {
                            const ativa = respostas[etapa.id] === opcao;

                            return (
                                <button
                                    key={opcao}
                                    type="button"
                                    onClick={() => responder(opcao)}
                                    aria-pressed={ativa}
                                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${ativa
                                            ? 'border-gold bg-gold text-navy'
                                            : 'border-cream/25 text-cream/80 hover:border-gold hover:text-gold'
                                        }`}
                                >
                                    {opcao}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4">
                        {indice > 0 ? (
                            <button
                                type="button"
                                onClick={voltar}
                                className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/45 transition-colors hover:text-cream"
                            >
                                Voltar
                            </button>
                        ) : (
                            <span />
                        )}

                        <button
                            type="button"
                            onClick={pular}
                            className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/45 underline-offset-4 transition-colors hover:text-gold hover:underline"
                        >
                            Pular
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                        Mensagem pronta
                    </p>

                    <p className="mt-3 whitespace-pre-line rounded-xl border border-cream/15 bg-navy/60 p-4 text-sm leading-relaxed text-cream/80">
                        {resumo}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-5">
                        <a
                            href={linkWhatsApp(resumo)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-navy shadow-[0_10px_30px_-8px_rgba(201,162,39,0.6)] transition-all hover:bg-cream hover:shadow-[0_14px_36px_-8px_rgba(201,162,39,0.75)]"
                        >
                            Abrir no WhatsApp
                            <span
                                aria-hidden="true"
                                className="transition-transform group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </a>

                        <button
                            type="button"
                            onClick={recomecar}
                            className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/45 transition-colors hover:text-gold"
                        >
                            Refazer
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}