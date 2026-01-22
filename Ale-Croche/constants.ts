import { NavItem, Product, Review, SectionId } from './types';

export const BRAND_NAME = "Ale Crochê";
export const WHATSAPP_NUMBER = "5511968365319";
export const DEFAULT_MSG = "Olá! Gostaria de saber mais sobre os produtos de crochê da Ale Crochê 💕";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: SectionId.HOME },
  { label: 'A Artista', href: SectionId.ABOUT },
  { label: 'Coleção', href: SectionId.GALLERY },
  { label: 'Consultoria IA', href: SectionId.AI_ASSISTANT },
  { label: 'Contato', href: SectionId.CONTACT },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Bolsa Noir com Corrente',
    category: 'Acessórios',
    image: '/images/bolsa-corrente.jpg',
    description: 'Elegância noturna em crochê estruturado com acabamento em corrente prateada e detalhe de coração.'
  },
  {
    id: '2',
    title: 'Saída de Praia Coral',
    category: 'Moda Praia',
    image: '/images/saia-praia.jpg',
    description: 'A leveza do verão em uma trama aberta e respirável. Perfeita para dias de sol na praia.'
  },
  {
    id: '3',
    title: 'Conjunto Boho Natural',
    category: 'Moda Praia',
    image: '/images/conjunto-croche.jpg',
    description: 'Top e saia em algodão cru. O visual artesanal chic indispensável para o seu resort wear.'
  },
  {
    id: '4',
    title: 'Sousplat Natalino Royal',
    category: 'Mesa Posta',
    image: '/images/tapete-vermelho.jpg',
    description: 'Vermelho intenso para celebrar momentos especiais. Detalhes sofisticados em acabamento festonê.'
  },
  {
    id: '5',
    title: 'Bolsa de Ombro Everyday',
    category: 'Acessórios',
    image: '/images/bolsa-preta.jpg',
    description: 'Espaçosa, moderna e resistente. O crochê estruturado ideal para compor looks urbanos com estilo.'
  },
  {
    id: '6',
    title: 'Porta-Joias Safira',
    category: 'Decoração',
    image: '/images/porta-joias.jpg',
    description: 'Organize com charme. Fio de malha azul petróleo com tampa ajustada, perfeito para pequenos tesouros.'
  },
  {
    id: '7',
    title: 'Centro de Mesa Floral',
    category: 'Decoração',
    image: '/images/sousplat-branco.jpg',
    description: 'Delicadeza em cada ponto. Tom off-white ideal para compor com arranjos naturais e minimalistas.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Mariana S.',
    text: 'A delicadeza do trabalho da Ale é impressionante. Comprei uma bolsa e não largo mais!',
    rating: 5
  },
  {
    id: '2',
    name: 'Fernanda L.',
    text: 'Presenteei minha mãe com um cesto e ela amou. O acabamento é perfeito.',
    rating: 5
  },
  {
    id: '3',
    name: 'Beatriz C.',
    text: 'Atendimento maravilhoso e o produto chegou super cheiroso e bem embalado.',
    rating: 5
  }
];