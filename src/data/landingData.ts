import { ProcessStep, FormulaItem, DeliverableItem, BonusItem, TestimonialItem, FaqItem, OrderBumpItem } from '../types';
import { APP_IMAGES } from './images';

export const CHECKOUT_BASIC_URL = "https://pay.cakto.com.br/tcigszt_1046784"; // R$ 19,99
export const CHECKOUT_COMPLETE_URL = "https://pay.cakto.com.br/34rnsrh_1046784"; // R$ 27,99
export const CHECKOUT_URL = CHECKOUT_BASIC_URL;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: '01',
    number: '01',
    title: 'ERVAS',
    subtitle: 'Seleção botânica',
    description: 'Escolha de folhas, resinas naturais, flores secas e madeiras aromáticas puras.',
    image: APP_IMAGES.step1Ervas,
    tag: 'Base Aromática'
  },
  {
    id: '02',
    number: '02',
    title: 'MISTURA',
    subtitle: 'Harmonização dos pós',
    description: 'Moagem suave no pilão para liberar notas florais, amadeiradas e resinosas.',
    image: APP_IMAGES.step2Mistura,
    tag: 'Pilão & Proporção'
  },
  {
    id: '03',
    number: '03',
    title: 'MASSA',
    subtitle: 'Liga 100% natural',
    description: 'Adição da goma botânica vegetal para obter a consistência maleável perfeita.',
    image: APP_IMAGES.step3Massa,
    tag: 'Ponto da Massa'
  },
  {
    id: '04',
    number: '04',
    title: 'MODELAGEM',
    subtitle: 'Formato artesanal',
    description: 'Modelagem manual em bastões, cones e varetas no padrão tradicional.',
    image: APP_IMAGES.step4Modelagem,
    tag: 'Cones & Varetas'
  },
  {
    id: '05',
    number: '05',
    title: 'SECAGEM',
    subtitle: 'Cura natural à sombra',
    description: 'Secagem gradual que preserva os óleos essenciais e garante queima uniforme.',
    image: APP_IMAGES.step5Secagem,
    tag: 'Preservação'
  },
  {
    id: '06',
    number: '06',
    title: 'INCENSO PRONTO',
    subtitle: 'Aroma puro e acolhedor',
    description: 'Seu incenso natural pronto para queimar, perfumar a casa ou encantar amigos.',
    image: APP_IMAGES.step6Pronto,
    tag: 'Queima Perfeita'
  }
];

export const FORMULA_CATEGORIES = [
  'TODAS',
  'RELAXAMENTO',
  'SONO',
  'MEDITAÇÃO',
  'AMBIENTE',
  'AUTOCUIDADO',
  'PROTEÇÃO',
  'PROSPERIDADE',
  'HARMONIA',
  'AROMAS FLORAIS',
  'ESPECIARIAS',
  'NATURAIS'
];

export const FORMULA_ITEMS: FormulaItem[] = [
  {
    id: 'f1',
    name: 'Brisa de Alfazema & Camomila',
    category: 'RELAXAMENTO',
    intention: 'Para criar uma atmosfera calma e desacelerar após um dia intenso.',
    herbs: ['Lavanda Francesa', 'Flores de Camomila', 'Madeira de Cedro'],
    aromaNote: 'Floral Suave & Doce',
    format: 'Cone Artesanal'
  },
  {
    id: 'f2',
    name: 'Serenidade Noturna',
    category: 'SONO',
    intention: 'Para acompanhar momentos de descanso e preparar o quarto para uma noite tranquila.',
    herbs: ['Erva-Cidreira', 'Flor de Maracujá', 'Sândalo'],
    aromaNote: 'Cítrico Herbáceo Delicado',
    format: 'Vareta Fina'
  },
  {
    id: 'f3',
    name: 'Templo de Olíbano & Mirra',
    category: 'MEDITAÇÃO',
    intention: 'Para momentos de reflexão, leitura, ioga e conexão interior.',
    herbs: ['Resina de Olíbano', 'Mirra da Arábia', 'Benjoim'],
    aromaNote: 'Balsâmico & Amadeirado',
    format: 'Bastão Tradicional'
  },
  {
    id: 'f4',
    name: 'Jardim de Rosas & Alecrim',
    category: 'AUTOCUIDADO',
    intention: 'Para um banho relaxante e rituais de cuidado pessoal.',
    herbs: ['Pétalas de Rosas', 'Alecrim Fresco Seco', 'Canela em Pó'],
    aromaNote: 'Floral Estimulante',
    format: 'Cone Cascata'
  },
  {
    id: 'f5',
    name: 'Sálvia Branca & Eucalipto',
    category: 'AMBIENTE',
    intention: 'Para renovar o ar da casa e trazer sensação de frescor e leveza.',
    herbs: ['Folhas de Sálvia', 'Eucalipto Glóbulos', 'Resina de Breu Branco'],
    aromaNote: 'Fresco & Canforado',
    format: 'Bastão Defumador'
  },
  {
    id: 'f6',
    name: 'Especiarias Douradas & Cravo',
    category: 'PROSPERIDADE',
    intention: 'Para criar um ambiente caloroso, acolhedor e receptivo.',
    herbs: ['Canela do Ceilão', 'Cravo-da-Índia', 'Casca de Laranja Doce'],
    aromaNote: 'Quente & Especiado',
    format: 'Vareta Rústica'
  },
  {
    id: 'f7',
    name: 'Flor de Laranjeira & Jasmim',
    category: 'AROMAS FLORAIS',
    intention: 'Para perfumar a sala com sofisticação botânica artesanal.',
    herbs: ['Flor de Laranjeira', 'Jasmim Sambac', 'Raiz de Vetiver'],
    aromaNote: 'Floral Nobre Envolvente',
    format: 'Cone Padrão'
  },
  {
    id: 'f8',
    name: 'Palo Santo Natural & Cedro',
    category: 'HARMONIA',
    intention: 'Para equilibrar energias e perfumar a casa com notas sagradas.',
    herbs: ['Aparas de Palo Santo', 'Cedro do Atlas', 'Estoraque'],
    aromaNote: 'Madeira Nobre Amendoada',
    format: 'Bastão Puro'
  }
];

export const DELIVERABLES_LIST: DeliverableItem[] = [
  {
    id: 'd1',
    number: '01',
    title: 'GUIA VISUAL PRÁTICO',
    description: 'Fotografias em alta resolução de cada etapa, da escolha da matéria-prima até a modelagem final.',
    highlight: 'Passo a passo fotográfico',
    iconName: 'BookOpen'
  },
  {
    id: 'd2',
    number: '02',
    title: '+200 FÓRMULAS E RECEITAS',
    description: 'Biblioteca organizada por momentos: relaxamento, autocuidado, aromas florais, madeiras e especiarias.',
    highlight: 'Fórmulas testadas e aprovadas',
    iconName: 'Sparkles'
  },
  {
    id: 'd3',
    number: '03',
    title: 'GUIA DE INGREDIENTES BOTÂNICOS',
    description: 'Aprenda quais folhas, resinas e pós naturais funcionam melhor e como conservá-los em casa.',
    highlight: '100% natural e acessível',
    iconName: 'Leaf'
  },
  {
    id: 'd4',
    number: '04',
    title: 'LISTA DE FORNECEDORES CONFIÁVEIS',
    description: 'Contatos verificados de fornecedores no Brasil para comprar matérias-primas com melhor preço.',
    highlight: 'Economize tempo e dinheiro',
    iconName: 'Truck'
  },
  {
    id: 'd5',
    number: '05',
    title: 'GUIA DE PRESENTES ARTESANAIS',
    description: 'Ideias de embalagens ecológicas, tags e combinações para encantar amigos e familiares.',
    highlight: 'Presenteie com afeto',
    iconName: 'Gift'
  },
  {
    id: 'd6',
    number: '06',
    title: 'TABELA DE PRECIFICAÇÃO PRÁTICA',
    description: 'Calculadora simples para saber o custo exato por unidade e definir o valor se quiser vender.',
    highlight: 'Caso queira monetizar',
    iconName: 'Calculator'
  },
  {
    id: 'd7',
    number: '07',
    title: 'CHECKLIST PRIMEIRA PRODUÇÃO',
    description: 'Roteiro prático para você separar os materiais e fazer sua primeira fornada sem erros.',
    highlight: 'Tudo pronto em 1 folha',
    iconName: 'CheckSquare'
  },
  {
    id: 'd8',
    number: '08',
    title: 'CHECKLIST PRIMEIRA VENDA',
    description: 'Passo a passo sem complicação para quem decidir montar os primeiros kits e oferecer a conhecidos.',
    highlight: 'Sem complicação',
    iconName: 'TrendingUp'
  }
];

export const BONUS_LIST: BonusItem[] = [
  {
    id: 'b1',
    number: 'BÔNUS 01',
    title: 'Guia dos 30 Momentos',
    subtitle: 'Rotinas & Ambientes',
    description: '30 ideias acolhedoras para incorporar aromas naturais na sua rotina matinal, leitura, banho e relaxamento.',
    badge: 'Incluso Gratuitamente',
    image: APP_IMAGES.headerHero
  },
  {
    id: 'b2',
    number: 'BÔNUS 02',
    title: 'Guia de Presentes Artesanais',
    subtitle: 'Kits & Apresentações',
    description: 'Modelos criativos de caixas, papéis kraft, fios de juta e mensagens afetivas para transformar incensos em presentes únicos.',
    badge: 'Incluso Gratuitamente',
    image: APP_IMAGES.caixaPresente
  },
  {
    id: 'b3',
    number: 'BÔNUS 03',
    title: 'Checklist Primeira Produção',
    subtitle: 'Guia Rápido de Bancada',
    description: 'Guia visual de bolso com todas as medidas de bancada e lista de utensílios que você já tem na sua cozinha.',
    badge: 'Incluso Gratuitamente',
    image: APP_IMAGES.checklistBancada
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    type: 'hobby',
    tag: 'Hobby & Autocuidado',
    name: 'Mariana Ramos',
    role: 'Pratica em casa',
    location: 'Belo Horizonte, MG',
    quote: 'Comecei fazendo para mim nos fins de semana e agora faço para presentear minhas amigas. O processo de misturar as ervas e sentir o cheiro fresco é uma verdadeira terapia.',
    highlight: '“Uma verdadeira terapia aos fins de semana”',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't2',
    type: 'presente',
    tag: 'Presente Criativo',
    name: 'Camila Torres',
    role: 'Amante de artesanato',
    location: 'Curitiba, PR',
    quote: 'Adorei poder criar algo artesanal em vez de simplesmente comprar pronto no mercado. Meus familiares ficaram encantados quando receberam cones aromáticos feitos por mim no Natal.',
    highlight: '“Meus familiares ficaram encantados com os presentes”',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    rating: 5
  },
  {
    id: 't3',
    type: 'renda',
    tag: 'Pequena Produção',
    name: 'Patrícia Medeiros',
    role: 'Produção artesanal',
    location: 'São Paulo, SP',
    quote: 'Comecei testando alguns aromas para meu próprio consumo e depois montei meus primeiros kits em caixinhas de papel kraft. Em menos de 2 semanas vendi todos para colegas do trabalho.',
    highlight: '“Vendi todos os primeiros kits para colegas”',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    rating: 5
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso ter alguma experiência prévia para começar?',
    answer: 'Não! O método foi desenhado exatamente para quem nunca fez nenhum produto artesanal na vida. O passo a passo é 100% visual e começa do mais absoluto zero, com utensílios que você já possui na sua cozinha.'
  },
  {
    id: 'faq-2',
    question: 'Preciso entender de química ou aromaterapia avançada?',
    answer: 'De forma alguma. As receitas já vêm com as proporções exatas de ervas, resinas e ligas naturais. Você só precisa seguir as quantidades indicadas para obter a consistência e a queima perfeitas.'
  },
  {
    id: 'faq-3',
    question: 'Posso fazer apenas para meu próprio uso e hobby?',
    answer: 'Sim, com certeza! A grande maioria de nossas alunas começa exclusivamente pelo prazer de aprender uma nova habilidade relaxante, perfumar a própria casa com ingredientes 100% puros e presentear pessoas queridas.'
  },
  {
    id: 'faq-4',
    question: 'Preciso de muito espaço ou oficina para produzir?',
    answer: 'Não. Uma mesa pequena ou até mesmo a bancada da sua cozinha é mais do que suficiente. A produção é limpa, silenciosa, livre de produtos químicos agressivos e utiliza recipientes comuns.'
  },
  {
    id: 'faq-5',
    question: 'Posso vender meus incensos depois se eu quiser?',
    answer: 'Sim! O método inclui módulos opcionais com tabela de precificação, fornecedores de matéria-prima com preço de atacado, guia de embalagens e checklist de primeira venda para quem quiser transformar a habilidade em renda extra.'
  },
  {
    id: 'faq-6',
    question: 'Como recebo o acesso ao material?',
    answer: 'O acesso é imediato. Assim que o pagamento for confirmado, você recebe no seu e-mail os dados de acesso para visualizar o material no seu celular, tablet ou computador, além de poder baixar tudo para imprimir se desejar.'
  },
  {
    id: 'faq-7',
    question: 'Por quanto tempo tenho acesso ao Método?',
    answer: 'O seu acesso é vitalício! Você pode consultar os guias, fórmulas e vídeos de demonstração quando quiser, no seu próprio ritmo, incluindo todas as atualizações futuras.'
  },
  {
    id: 'faq-8',
    question: 'Tenho algum suporte para tirar dúvidas?',
    answer: 'Sim! Você conta com área de suporte para esclarecer qualquer dúvida sobre ingredientes, ponto da massa, tempo de secagem ou combinações aromáticas.'
  }
];

export const ORDER_BUMP_ITEMS: OrderBumpItem[] = [
  {
    id: 'bump-labels',
    title: 'Kit Etiquetas & Embalagens Artesanais',
    price: 7.90,
    priceFormatted: 'R$ 7,90',
    description: 'Modelos de etiquetas, tags botânicas prontas para impressão e ideias de apresentação para deixar seus incensos ainda mais bonitos.',
    highlight: 'Design pronto para imprimir',
    badge: 'Recomendado'
  },
  {
    id: 'bump-combos',
    title: 'Biblioteca de +100 Combinações Aromáticas',
    price: 9.90,
    priceFormatted: 'R$ 9,90',
    description: '100 combinações harmônicas de ervas e madeiras para você criar aromas únicos sem precisar ficar adivinhando o que combina com o quê.',
    highlight: 'Combinações infalíveis',
    badge: 'Popular'
  },
  {
    id: 'bump-sales',
    title: 'Kit Incenso Artesanal para Venda',
    price: 12.90,
    priceFormatted: 'R$ 12,90',
    description: 'Calculadora de margem de lucro, catálogo digital editável e checklist de atendimento para quem quiser começar a vender com segurança.',
    highlight: 'Para monetizar',
    badge: 'Opcional'
  }
];
