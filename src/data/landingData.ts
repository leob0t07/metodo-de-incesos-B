import ugcCamila from '../assets/images/ugc_camila_1787688004712.jpg';
import ugcMarcos from '../assets/images/ugc_marcos_1787688017388.jpg';
import ugcFernanda from '../assets/images/ugc_fernanda_1787688029679.jpg';

export interface FormulaItem {
  id: string;
  name: string;
  category: 'florais' | 'herbais' | 'amadeirados' | 'resinosos' | 'citricos';
  categoryLabel: string;
  purpose: string;
  ingredients: string[];
  burnTime: string;
  intensity: string;
  notes: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  stars: number;
  timeAgo: string;
  verified: boolean;
  avatarText: string;
  avatarBg: string;
  avatarUrl?: string;
  quote: string;
  highlight: string;
  imageTag: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FORMULAS_DATA: FormulaItem[] = [
  {
    id: 'f1',
    name: 'Serenidade de Lavanda & Alfazema',
    category: 'florais',
    categoryLabel: '🌸 Florais',
    purpose: 'Relaxamento profundo, sono restaurador e alívio do estresse diário',
    ingredients: ['Flor de Lavanda Francesa', 'Botões de Camomila', 'Pó de Makko Puro', 'Gotas de Óleo Essencial Puro'],
    burnTime: '45 a 55 min',
    intensity: 'Suave e Envolvente',
    notes: 'Toque floral aveludado sem notas amargas',
    iconName: 'Sparkles'
  },
  {
    id: 'f2',
    name: 'Rosa Mística & Jasmim Imperial',
    category: 'florais',
    categoryLabel: '🌸 Florais',
    purpose: 'Harmonia afetiva, amor-próprio e elevação do padrão vibratório',
    ingredients: ['Pétalas de Rosas Vermelhas Secas', 'Flores de Jasmim', 'Goma Arábica Orgânica', 'Canela em casca moída'],
    burnTime: '50 a 60 min',
    intensity: 'Floral Doce Elegante',
    notes: 'Perfeito para rituais de autocuidado',
    iconName: 'Heart'
  },
  {
    id: 'f3',
    name: 'Alecrim do Campo & Sálvia Branca',
    category: 'herbais',
    categoryLabel: '🌿 Herbais',
    purpose: 'Purificação densa, clareza mental e renovação de energias',
    ingredients: ['Folhas de Alecrim Silvestre', 'Sálvia Branca moída', 'Breu Branco triturado', 'Farinha de Madeira Neutra'],
    burnTime: '40 a 50 min',
    intensity: 'Fresco e Penetrante',
    notes: 'Aroma fresco e canforado, ideal para estudos e trabalho',
    iconName: 'Wind'
  },
  {
    id: 'f4',
    name: 'Manjericão Sagrado & Hortelã',
    category: 'herbais',
    categoryLabel: '🌿 Herbais',
    purpose: 'Foco instantâneo, ânimo e desobstrução das vias aéreas',
    ingredients: ['Manjericão verde seco', 'Folhas de Hortelã-Pimenta', 'Alcatrão vegetal base', 'Cravo moído'],
    burnTime: '45 min',
    intensity: 'Revigorante',
    notes: 'Sem ardor nos olhos, queima 100% limpa',
    iconName: 'Sun'
  },
  {
    id: 'f5',
    name: 'Sândalo Nobre & Canela do Ceilão',
    category: 'amadeirados',
    categoryLabel: '🪵 Amadeirados',
    purpose: 'Prosperidade material, magnetismo pessoal e acolhimento',
    ingredients: ['Pó de Sândalo Vermelho', 'Canela em Pau Moída Fina', 'Resina de Benjoim', 'Goma Tragacanto'],
    burnTime: '60 a 70 min',
    intensity: 'Quente e Amadeirado',
    notes: 'Aroma marcante com persistência de mais de 6 horas no ambiente',
    iconName: 'Flame'
  },
  {
    id: 'f6',
    name: 'Cedro do Atlas & Noz-Moscada',
    category: 'amadeirados',
    categoryLabel: '🪵 Amadeirados',
    purpose: 'Enraizamento, estabilidade emocional e ancoramento',
    ingredients: ['Serragem fina de Cedro', 'Noz-moscada ralada na hora', 'Mirra Somaliana', 'Pó base de queima'],
    burnTime: '50 min',
    intensity: 'Amadeirado Nobre',
    notes: 'Sensação aconchegante de cabana na floresta',
    iconName: 'TreePine'
  },
  {
    id: 'f7',
    name: 'Breu Branco Amazônico & Mirra',
    category: 'resinosos',
    categoryLabel: '🌱 Resinosos',
    purpose: 'Defumação xamânica pesada, quebra de bloqueios e proteção',
    ingredients: ['Resina de Breu Branco Puro', 'Lágrimas de Mirra', 'Carvão vegetal ativado 0%', 'Pó de Taboa aglutinante'],
    burnTime: '55 min',
    intensity: 'Profundo e Místico',
    notes: 'Queima contínua sem necessidade de braseiro de narguilé',
    iconName: 'Shield'
  },
  {
    id: 'f8',
    name: 'Olíbano Sagrado (Frankincense)',
    category: 'resinosos',
    categoryLabel: '🌱 Resinosos',
    purpose: 'Conexão espiritual, meditação profunda e oração',
    ingredients: ['Gotas de Olíbano moídas', 'Flor de Calêndula', 'Pó de Cedro Base', 'Água de Rosas para liga'],
    burnTime: '65 min',
    intensity: 'Resinoso Cítrico Nobre',
    notes: 'A clássica fragrância dos templos milenares do Egito',
    iconName: 'Sparkles'
  },
  {
    id: 'f9',
    name: 'Capim-Limão & Laranja Doce',
    category: 'citricos',
    categoryLabel: '🍊 Cítricos',
    purpose: 'Alegria, combate à ansiedade e purificação de odores domésticos',
    ingredients: ['Cascas de Laranja desidratadas', 'Capim-Santo triturado', 'Erva-Doce em grãos moídos', 'Aglutinante vegetal'],
    burnTime: '45 min',
    intensity: 'Cítrico Solar e Doce',
    notes: 'Perfeito para salas, cozinhas e recepções',
    iconName: 'Zap'
  },
  {
    id: 'f10',
    name: 'Erva-Doce, Anis & Tangerina',
    category: 'citricos',
    categoryLabel: '🍊 Cítricos',
    purpose: 'Harmonia familiar, serenidade e boas conversas',
    ingredients: ['Sementes de Erva-doce', 'Anis Estrelado em pó', 'Pó de casca de Bergamota', 'Base de Madeira Macia'],
    burnTime: '50 min',
    intensity: 'Adocicado Frutado',
    notes: 'Traz acolhimento imediato a qualquer espaço',
    iconName: 'Smile'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Camila Rodrigues',
    city: 'Curitiba - PR',
    stars: 5,
    timeAgo: 'Enviado há 3 dias',
    verified: true,
    avatarText: 'CR',
    avatarBg: 'bg-[#2D5A43]',
    avatarUrl: ugcCamila,
    quote: 'Fiz meu primeiro incenso de alecrim com breu e queimou por mais de 2 horas seguidas! Acabou a dor de cabeça que eu tinha com incenso de mercado. É libertador saber exatamente o que está queimando na minha casa.',
    highlight: 'Queimou por mais de 2 horas e sem dor de cabeça!',
    imageTag: 'Incenso de Alecrim & Breu'
  },
  {
    id: 't2',
    name: 'Marcos Toledo',
    city: 'Belo Horizonte - MG',
    stars: 5,
    timeAgo: 'Enviado há 5 dias',
    verified: true,
    avatarText: 'MT',
    avatarBg: 'bg-[#C87D55]',
    avatarUrl: ugcMarcos,
    quote: 'As fórmulas do acervo são maravilhosas. A casa fica perfumada o dia inteiro sem aquele cheiro horrível de carvão queimado. O passo a passo das proporções é à prova de erros, acertei na primeira tentativa.',
    highlight: 'Acertei na primeira tentativa, casa perfumada o dia todo.',
    imageTag: 'Cones Cascata Naturais'
  },
  {
    id: 't3',
    name: 'Fernanda Lima',
    city: 'São Paulo - SP',
    stars: 5,
    timeAgo: 'Enviado ontem',
    verified: true,
    avatarText: 'FL',
    avatarBg: 'bg-[#1B382B]',
    avatarUrl: ugcFernanda,
    quote: 'Já montei 10 caixinhas de presente no fim de semana e minhas amigas ficaram enlouquecidas com o aroma e o acabamento. O manual é extremamente didático e o módulo de kits já se pagou 5 vezes!',
    highlight: 'Já montei 10 caixas e o método já se pagou 5x!',
    imageTag: 'Kit Presente Floral Alquímico'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    question: 'Preciso de equipamentos caros ou espaço especial para começar?',
    answer: 'Não! 100% do processo é adaptado para a sua cozinha comum. Você só precisa de uma tigela pequena, uma colher, água e as ervas ou resinas secas. Não é necessário comprar prensas, fornos especiais ou moldes caros.'
  },
  {
    question: 'E se meu incenso apagar no meio da queima?',
    answer: 'O grande segredo que os vídeos do YouTube não ensinam é a Proporção Áurea da Alquimia: a relação exata entre material combustível (madeira/erva), material aromático (resina/óleo) e o aglutinante botânico. Seguindo nossa régua de medição, seus incensos queimam do início ao fim de forma contínua, homogênea e sem apagar.'
  },
  {
    question: 'Onde encontro ou compro os ingredientes?',
    answer: 'Dentro do método incluímos o Mapa Completo de Fornecedores Nacionais com preços acessíveis de atacado e varejo, além de um guia completo para você colher e secar ervas do seu próprio jardim, feiras livres ou quintal (como alecrim, lavanda, cascas de laranja e folhas de louro).'
  },
  {
    question: 'Como e quando recebo o material?',
    answer: 'O acesso é imediato! Assim que o pagamento for confirmado pela plataforma segura, você recebe em seu e-mail os dados de login e acesso a todos os manuais digitais, cadernos de fórmulas, fichas de laboratório e bônus em formato interativo para celular, tablet ou computador.'
  },
  {
    question: 'Os incensos soltam fumaça preta ou são tóxicos?',
    answer: 'De forma alguma! Incensos industriais usam pó de carvão mineral, cola sintética, nitrato de potássio e perfumes petroquímicos (que causam rinite e enxaqueca). Nosso método ensina fórmulas 100% botânicas e medicinais com aromas limpos e fumaça translúcida purificadora.'
  },
  {
    question: 'Tenho garantia se não me adaptar?',
    answer: 'Sim, você tem 7 dias de Garantia Incondicional de Risco Zero. Teste o método, faça suas primeiras massas e queime seus incensos. Se por qualquer motivo não ficar encantada(o), basta nos mandar um único e-mail e devolveremos 100% do seu valor.'
  }
];
