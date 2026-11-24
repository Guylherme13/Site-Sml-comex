// ============ CONTEÚDO DO SITE ============
// Textos, planos e preços ficam aqui, separados do código visual.
// Para trocar um preço ou um texto, edite só este arquivo.
import { Ship, CalendarCheck, RefreshCw, FolderOpen, BarChart3, Lightbulb,
         MessageSquare, ClipboardList, Users, Search } from 'lucide-react';

// >>> TROQUE PELOS DADOS REAIS DO DONO <<<
export const contact = {
  owner: 'Nome do dono',
  whatsapp: '5585900000000', // só números: 55 + DDD + número
  email: 'contato@exemplo.com.br',
  city: 'Fortaleza, CE',
  instagram: '',
  linkedin: '',
};

// Gera o link do WhatsApp com a mensagem já escrita
export const whatsappLink = (msg = 'Olá! Gostaria de saber mais sobre a SmL Comex.') =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`;

export const hero = {
  title: 'Sua operação de Comércio Exterior organizada e sob controle.',
  subtitle: 'Suporte administrativo especializado em Comércio Exterior',
};

export const problems = {
  title: 'Sua empresa exporta ou importa, mas sua operação está realmente sob controle?',
  intro: 'Informações, prazos, documentos e vários parceiros ao mesmo tempo: sem uma equipe estruturada, a operação perde organização e visibilidade.',
  items: [
    { icon: Search, title: 'Falta de acompanhamento dos embarques', text: 'Difícil saber onde está cada carga e a situação de cada processo.' },
    { icon: CalendarCheck, title: 'Falta de controle de prazos', text: 'ETD, ETA, free time e datas importantes sem acompanhamento centralizado.' },
    { icon: MessageSquare, title: 'Comunicação descentralizada', text: 'Informações espalhadas entre agentes, transportadoras, despachantes e departamentos.' },
    { icon: ClipboardList, title: 'Pendências sem acompanhamento', text: 'Documentos e providências aguardando retorno de terceiros.' },
    { icon: Users, title: 'Sobrecarga da equipe interna', text: 'Comex acumulado com vendas, produção e financeiro.' },
  ],
  footer: 'A SmL Comex atende empresas que precisam de mais controle, mas não têm uma estrutura interna dedicada aos embarques.',
};

export const services = {
  title: 'Nós cuidamos dos seus embarques. Você foca no seu negócio.',
  intro: 'Suporte administrativo especializado em Comércio Exterior: acompanhamos processos, organizamos informações e monitoramos prazos e pendências.',
  items: [
    { icon: Ship, title: 'Acompanhamento de embarques', text: 'Monitoramento da reserva até a chegada ao destino.' },
    { icon: CalendarCheck, title: 'Controle de prazos', text: 'ETD, ETA, free time e datas importantes.' },
    { icon: RefreshCw, title: 'Follow-up operacional', text: 'Atualizações e pendências cobradas de terceiros.' },
    { icon: FolderOpen, title: 'Organização documental', text: 'Checklist administrativo dos documentos.' },
    { icon: BarChart3, title: 'Relatórios e indicadores', text: 'Embarques, atrasos e pendências consolidados.' },
    { icon: Lightbulb, title: 'Apoio estratégico', text: 'Oportunidades e alternativas comerciais.' },
  ],
};

export const steps = {
  title: 'Como funciona na prática',
  items: [
    'Sua empresa compartilha os dados dos embarques.',
    'Organizamos e centralizamos as informações.',
    'Acompanhamos os processos e cobramos atualizações.',
    'Você recebe relatórios com status, prazos e pendências.',
  ],
};

export const beforeAfter = {
  title: 'Sua equipe cuida do negócio. Nós cuidamos do acompanhamento dos embarques.',
  rows: [
    ['Informações espalhadas', 'Informações centralizadas'],
    ['Dificuldade de localizar embarques', 'Visibilidade dos processos'],
    ['Prazos sem controle consolidado', 'Controle de datas importantes'],
    ['Pendências sem histórico', 'Registro e acompanhamento'],
    ['Equipe sobrecarregada', 'Apoio administrativo externo'],
  ],
  footer: 'Todos os seus embarques acompanhados, com informações atualizadas, prazos monitorados e pendências em um único lugar. Sem contratar um novo funcionário, nem sobrecarregar sua equipe.',
  closing: 'Você cuida do crescimento da sua empresa. Nós mantemos seus embarques sob controle.',
};

// Há duas versões de texto no PDF (slides 4 e 8). Usei a do slide 8: edite aqui se preferir a outra.
export const about = {
  title: 'Conheça a SmL Comex',
  lead: 'Somos especializados em suporte administrativo a operações de Comércio Exterior, para empresas que precisam de mais organização, visibilidade e acompanhamento.',
  text: 'Atuamos como uma extensão administrativa da equipe do cliente: informações centralizadas, prazos acompanhados, pendências monitoradas e comunicação facilitada entre todos os envolvidos.',
  mission: 'Proporcionar organização, visibilidade e eficiência administrativa às operações de Comércio Exterior dos nossos clientes.',
  commitments: ['Organização das informações', 'Acompanhamento próximo', 'Comunicação clara e objetiva', 'Transparência nas atualizações', 'Suporte administrativo contínuo'],
  differential: 'Não somos mais um intermediário. Somos o parceiro que conecta informações, acompanha processos e dá visibilidade à sua empresa.',
};

export const plans = {
  title: 'Encontre a solução ideal para sua operação',
  intro: 'Planos mensais de acompanhamento administrativo, dimensionados pela quantidade de embarques e pelo nível de suporte.',
  items: [
    { tag: 'Entrada', name: 'SmL Essencial', price: 'R$ 690', limit: 'Até 5 embarques ativos simultâneos', highlight: false,
      features: ['Controle centralizado dos embarques', 'Acompanhamento de ETD e ETA', 'Controle de prazos e pendências', 'Follow-up operacional', 'Histórico de atualizações', 'Relatório mensal', 'Reunião mensal de alinhamento'] },
    { tag: 'Intermediário', name: 'SmL Gestão', price: 'R$ 990', limit: 'Até 10 embarques ativos simultâneos', highlight: true, extra: 'Tudo do Essencial, mais:',
      features: ['Relatório semanal', 'Checklist administrativo de documentos', 'Free time e devolução de contêineres', 'Indicadores de atrasos e pendências'] },
    { tag: 'Completo', name: 'SmL Consultoria', price: 'R$ 1.790', limit: 'Até 20 embarques ativos simultâneos', highlight: false, extra: 'Tudo do Gestão, mais:',
      features: ['Relatório semanal executivo', 'Cotação comparativa de fretes', 'Pesquisa de mercado e destinos', 'Indicadores e análise mensal', 'Reunião semanal de acompanhamento'] },
  ],
  extras: [
    { name: 'Embarque excedente (avulso)', price: 'R$ 390' },
    { name: 'Estudo de expansão: exportações', price: 'R$ 490' },
    { name: 'Estudo de expansão: importações', price: 'R$ 590' },
  ],
};
