import { PlanDetails, Testimonial, FaqItem, Deliverable } from '../types';

export const TRUST_SEALS = [
  '100% Ervas & Resinas',
  'Sem Fumaça Tóxica',
  'Queima Perfeita (sem apagar)',
  '100% Artesanal'
];

export const AUDIENCE_POINTS = [
  {
    roman: 'I',
    text: 'Pessoas que estão começando agora e nunca tiveram contato com a fabricação de incensos.'
  },
  {
    roman: 'II',
    text: 'Quem já tentou e não conseguiu — a massa esfarelou, o incenso apagou no meio ou o aroma sumiu na hora de acender.'
  },
  {
    roman: 'III',
    text: 'Quem acredita que não tem talento ou "mão boa" pra isso — e ainda não descobriu que o problema nunca foi talento, foi proporção.'
  }
];

export const THREE_STEPS = [
  {
    step: '1',
    name: 'Passo 1 — Entenda as Proporções',
    description: 'Descubra o equilíbrio exato entre base, aroma e aglutinante — a diferença entre um incenso que queima liso e um que apaga ou racha.',
    tag: 'Fundamento Alquímico'
  },
  {
    step: '2',
    name: 'Passo 2 — Prepare e Molde',
    description: 'Da mistura ao ponto certo de massa. Aprenda a hidratação correta e molde na vareta, cone ou bastão em poucos minutos.',
    tag: 'Técnica & Ponto de Massa'
  },
  {
    step: '3',
    name: 'Passo 3 — Seque e Queima',
    description: 'A técnica de secagem em ambiente ventilado que evita mofo e trincas — e o momento de acender seu primeiro incenso 100% artesanal.',
    tag: 'Cura & Ritual de Queima'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'camila',
    name: 'Camila Rodrigues',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    highlightQuote: 'Queimou por mais de 2 horas e sem dor de cabeça!',
    fullQuote: 'No meu primeiro incenso de olíbano com breu, ele queimou por mais de 2 horas seguidas! Acabou a dor de cabeça que eu tinha com incenso do mercado.',
    verified: true
  },
  {
    id: 'marcos',
    name: 'Marcos Toledo',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    highlightQuote: 'Acertei na primeira tentativa, casa perfumada e dia leve.',
    fullQuote: 'As fórmulas do acervo são maravilhosas. O passo a passo das proporções é à prova de erro — acertei na primeira tentativa.',
    verified: true
  },
  {
    id: 'fernanda',
    name: 'Fernanda Lima',
    stars: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    highlightQuote: 'Já montei 10 caixas e o método já se pagou 5x!',
    fullQuote: 'Já montei 10 caixinhas de presente no fim de semana e minhas amigas ficaram encantadas. O módulo de kits já se pagou 5 vezes!',
    verified: true
  }
];

export const DELIVERABLES: Deliverable[] = [
  {
    number: '1.',
    title: 'Entendendo a Proporção Certa',
    description: 'O passo a passo de como base, aroma e aglutinante se equilibram.',
    tag: 'Pilar Essencial'
  },
  {
    number: '2.',
    title: 'Guia de Ponto & Solução de Erros',
    description: 'Seu manual de socorro para massa esfarelando, incenso apagando ou aroma fraco.',
    tag: 'Manual Prático'
  },
  {
    number: '3.',
    title: 'Biblioteca de +50 Fórmulas Com Gramagem Exata',
    description: 'Fórmulas prontas por categoria, seu ponto de partida enquanto você não domina a proporção de cabeça.',
    tag: 'Acervo Completo'
  },
  {
    number: '4.',
    title: 'Guia dos Formatos: Varetas, Cones, Bastões e Tabletes',
    description: 'Os 4 formatos mais procurados do mercado botânico.',
    tag: 'Modelagem Alquímica'
  },
  {
    number: '5.',
    title: 'Mapa de Execução Rápida: Seu 1º Lote em 24 Horas',
    description: 'Do zero ao primeiro incenso pronto ainda essa semana.',
    tag: 'Ação Imediata'
  },
  {
    number: '6.',
    title: 'Kit Empreenda com Incensos',
    description: 'Estruturação de kits, precificação simples, tags e embalagens, e como fazer sua primeira venda.',
    tag: 'Monetização & Vendas'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como vou receber meu material?',
    answer: 'Assim que o pagamento for aprovado, você recebe um e-mail com o link de acesso. É só clicar, criar sua senha e o acesso é imediato.'
  },
  {
    id: 'faq-2',
    question: 'Terei acesso vitalício?',
    answer: 'Sim. Acesso vitalício, no seu ritmo, de onde estiver.'
  },
  {
    id: 'faq-3',
    question: 'Isso não é só mais um PDF de receitas que eu acho de graça na internet?',
    answer: 'Não. Receita pronta não te ensina o que fazer quando ela não funciona com a sua matéria-prima ou clima. Aqui você aprende a entender a proporção — pra ajustar qualquer fórmula, inclusive as suas próprias.'
  },
  {
    id: 'faq-4',
    question: 'E se meu incenso apagar no meio da queima?',
    answer: 'O Guia de Ponto & Solução de Erros resolve isso em menos de 1 minuto de consulta.'
  },
  {
    id: 'faq-5',
    question: 'Tenho garantia se não me adaptar?',
    answer: 'Sim, 7 dias, reembolso total, sem perguntas.'
  }
];

export const VALUE_REINFORCEMENT = [
  'Proporção Certa',
  'Guia de Ponto & Solução de Erros',
  'Biblioteca +50 Fórmulas',
  'Guia de Formatos',
  'Mapa de Execução 24h',
  'Kit Empreenda com Incensos'
];

export const CHECKOUT_URLS = {
  completo: 'https://pay.cakto.com.br/34rnsrh_1046784',
  essencial: 'https://pay.cakto.com.br/tcigszt_1046784',
  downsell: 'https://pay.cakto.com.br/buraxw2_1046784'
};

export const PLANS: { completo: PlanDetails; essencial: PlanDetails } = {
  completo: {
    id: 'completo',
    name: 'COMPLETO',
    badge: '⭐ Mais Escolhido',
    price: 'R$ 27,99',
    originalPrice: 'R$ 69,00',
    highlight: true,
    features: [
      { title: 'Tudo do Pacote Essencial', included: true },
      { title: 'Biblioteca +50 Fórmulas', included: true },
      { title: 'Guia de Ponto & Solução de Erros', included: true },
      { title: 'Guia de Formatos (Varetas, Cones, Bastões, Tabletes)', included: true },
      { title: 'Mapa de Execução Rápida 24h', included: true },
      { title: 'Kit Empreenda com Incensos', included: true },
      { title: 'Acesso Vitalício + Atualizações', included: true }
    ],
    ctaText: 'Quero o Completo por R$ 27,99'
  },
  essencial: {
    id: 'essencial',
    name: 'ESSENCIAL',
    price: 'R$ 19,99',
    highlight: false,
    features: [
      { title: 'Método Base da Proporção Certa', included: true },
      { title: 'Guia de Ingredientes, Madeiras e Resinas', included: true },
      { title: '10 Fórmulas Básicas', included: true },
      { title: 'Garantia de 7 dias', included: true },
      { title: 'Biblioteca +50 Fórmulas', included: false },
      { title: 'Guia de Ponto & Solução de Erros', included: false },
      { title: 'Kit Empreenda com Incensos', included: false }
    ],
    ctaText: 'Quero o Essencial por R$ 19,99'
  }
};
