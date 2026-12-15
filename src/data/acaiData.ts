import {
  AcaiBaseOption,
  BuilderIngredientOption,
  BuilderToppingOption,
  CupSizeOption,
  MenuItem,
  PromoItem,
} from '../types/acai';

export const HERO_ACAI_IMAGE = '/src/assets/images/hero_acai_ninho_1797291972098.jpg';

// Número demonstrativo claramente fictício (configurável posteriormente)
export const DEMO_WHATSAPP_NUMBER = '5500999999999';

export const CUP_SIZES: CupSizeOption[] = [
  {
    id: '300ml',
    label: '300 ml',
    shortLabel: '300ml',
    price: 14.9,
    scale: 0.78,
    cupsApprox: 'Porção leve',
  },
  {
    id: '500ml',
    label: '500 ml',
    shortLabel: '500ml',
    price: 19.9,
    scale: 0.9,
    cupsApprox: 'O mais pedido',
  },
  {
    id: '800ml',
    label: '800 ml',
    shortLabel: '800ml',
    price: 26.9,
    scale: 1.02,
    cupsApprox: 'Copo generoso',
  },
  {
    id: '1l',
    label: '1 litro',
    shortLabel: '1L',
    price: 32.9,
    scale: 1.14,
    cupsApprox: 'Para dividir',
  },
];

export const ACAI_BASES: AcaiBaseOption[] = [
  {
    id: 'tradicional',
    name: 'Açaí tradicional',
    description: 'Creme puro de açaí batido com textura aveludada e sabor marcante.',
    primaryColor: '#4A127A',
    secondaryColor: '#310954',
    highlightColor: '#6E26AE',
  },
  {
    id: 'banana',
    name: 'Açaí com banana',
    description: 'Creme naturalmente adocicado e ultra macio batido com banana.',
    primaryColor: '#5B1D84',
    secondaryColor: '#3E115E',
    highlightColor: '#8137B5',
  },
  {
    id: 'morango',
    name: 'Açaí com morango',
    description: 'Combinação frutada e vibrante de açaí cremoso com morango.',
    primaryColor: '#6F176A',
    secondaryColor: '#490B47',
    highlightColor: '#982B8E',
  },
];

export const BUILDER_INGREDIENTS: BuilderIngredientOption[] = [
  {
    id: 'leite-ninho',
    name: 'Leite Ninho',
    price: 0,
    category: 'cremoso',
    swatchColor: '#FFF7E0',
  },
  {
    id: 'morango',
    name: 'Morango',
    price: 3.5,
    category: 'fruta',
    swatchColor: '#E11D48',
  },
  {
    id: 'banana',
    name: 'Banana',
    price: 0,
    category: 'fruta',
    swatchColor: '#FDE047',
  },
  {
    id: 'granola',
    name: 'Granola',
    price: 0,
    category: 'crocante',
    swatchColor: '#C68B3C',
  },
  {
    id: 'pacoca',
    name: 'Paçoca',
    price: 0,
    category: 'crocante',
    swatchColor: '#D49A5A',
  },
  {
    id: 'confete',
    name: 'Confete',
    price: 2.5,
    category: 'crocante',
    swatchColor: '#EC4899',
  },
  {
    id: 'oreo',
    name: 'Oreo',
    price: 3.5,
    category: 'crocante',
    swatchColor: '#27272A',
  },
  {
    id: 'bis',
    name: 'Bis',
    price: 3.0,
    category: 'crocante',
    swatchColor: '#6B3E26',
  },
  {
    id: 'coco-ralado',
    name: 'Coco ralado',
    price: 0,
    category: 'crocante',
    swatchColor: '#F8FAFC',
  },
  {
    id: 'gotas-chocolate',
    name: 'Gotas de chocolate',
    price: 3.0,
    category: 'crocante',
    swatchColor: '#3B2314',
  },
  {
    id: 'amendoim',
    name: 'Amendoim',
    price: 0,
    category: 'crocante',
    swatchColor: '#D9A05B',
  },
];

export const BUILDER_TOPPINGS: BuilderToppingOption[] = [
  {
    id: 'leite-condensado',
    name: 'Leite condensado',
    price: 0,
    drizzleColor: '#FFF3D1',
    drizzleHighlight: '#FFFFFF',
  },
  {
    id: 'nutella',
    name: 'Nutella',
    price: 5.0,
    drizzleColor: '#4A2616',
    drizzleHighlight: '#6E3B23',
  },
  {
    id: 'calda-chocolate',
    name: 'Calda de chocolate',
    price: 0,
    drizzleColor: '#361A0E',
    drizzleHighlight: '#5A2F1B',
  },
  {
    id: 'calda-morango',
    name: 'Calda de morango',
    price: 0,
    drizzleColor: '#D91B42',
    drizzleHighlight: '#F45172',
  },
  {
    id: 'creme-avela',
    name: 'Creme de avelã',
    price: 4.0,
    drizzleColor: '#653721',
    drizzleHighlight: '#8D5236',
  },
  {
    id: 'mel',
    name: 'Mel',
    price: 2.0,
    drizzleColor: '#E59A17',
    drizzleHighlight: '#F9C449',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'menu-tradicional',
    name: 'Açaí Tradicional',
    category: 'Clássicos',
    description:
      'Açaí puro e cremoso servido com rodelas frescas de banana, granola crocante e toque suave de mel.',
    price: 18.9,
    volumeLabel: '500 ml',
    image: '/src/assets/images/menu_acai_tradicional_1797291973074.jpg',
    presetConfig: {
      sizeId: '500ml',
      baseId: 'tradicional',
      ingredientIds: ['banana', 'granola'],
      toppingIds: ['mel'],
    },
  },
  {
    id: 'menu-leite-ninho',
    name: 'Açaí com Leite Ninho',
    category: 'Cremosos',
    description:
      'Camadas generosas do nosso açaí mais cremoso intercaladas com Leite Ninho em pó e leite condensado.',
    price: 22.9,
    volumeLabel: '500 ml',
    image: '/src/assets/images/menu_acai_leite_ninho_1797291974141.jpg',
    presetConfig: {
      sizeId: '500ml',
      baseId: 'tradicional',
      ingredientIds: ['leite-ninho'],
      toppingIds: ['leite-condensado'],
    },
  },
  {
    id: 'menu-morango',
    name: 'Açaí com Morango',
    category: 'Clássicos',
    description:
      'Açaí cremoso finalizado com morangos frescos fatiados, calda de morango artesanal e nuvem de Leite Ninho.',
    price: 23.9,
    volumeLabel: '500 ml',
    image: '/src/assets/images/menu_acai_morango_1797291973621.jpg',
    presetConfig: {
      sizeId: '500ml',
      baseId: 'morango',
      ingredientIds: ['morango', 'leite-ninho'],
      toppingIds: ['calda-morango'],
    },
  },
  {
    id: 'menu-sensacao',
    name: 'Açaí Sensação',
    category: 'Especiais',
    description:
      'Encontro irresistível de açaí com cobertura generosa de Nutella, morangos selecionados e gotas de chocolate.',
    price: 27.9,
    volumeLabel: '500 ml',
    image: '/src/assets/images/menu_acai_sensacao_1797291974463.jpg',
    presetConfig: {
      sizeId: '500ml',
      baseId: 'tradicional',
      ingredientIds: ['morango', 'gotas-chocolate'],
      toppingIds: ['nutella'],
    },
  },
  {
    id: 'menu-crocante',
    name: 'Açaí Crocante',
    category: 'Especiais',
    description:
      'Explosão de texturas com Oreo, pedaços de Bis, paçoca desmanchando, amendoim torrado e granola dourada.',
    price: 25.9,
    volumeLabel: '500 ml',
    image: '/src/assets/images/menu_acai_crocante_1797291974393.jpg',
    presetConfig: {
      sizeId: '500ml',
      baseId: 'tradicional',
      ingredientIds: ['oreo', 'bis', 'pacoca', 'amendoim', 'granola'],
      toppingIds: ['calda-chocolate'],
    },
  },
  {
    id: 'menu-especial-casa',
    name: 'Açaí Especial da Casa',
    category: 'Cremosos',
    description:
      'Nossa assinatura exclusiva de 800 ml: Leite Ninho em abundância, morangos frescos, granola e leite condensado.',
    price: 31.9,
    volumeLabel: '800 ml',
    image: HERO_ACAI_IMAGE,
    presetConfig: {
      sizeId: '800ml',
      baseId: 'tradicional',
      ingredientIds: ['leite-ninho', 'morango', 'granola'],
      toppingIds: ['leite-condensado'],
    },
  },
];

export const PROMO_ITEMS: PromoItem[] = [
  {
    id: 'promo-combo-duplo',
    title: 'Combo Duplo Cremoso',
    subtitle: '2x Copos de 500 ml',
    description:
      'Dois copos de Açaí com Leite Ninho, morangos frescos e leite condensado para aproveitar acompanhado.',
    originalPrice: 46.8,
    promoPrice: 37.9,
    variant: 'combo-duplo',
    itemsSummary: '2x 500 ml · Leite Ninho · Morango · Leite condensado',
  },
  {
    id: 'promo-acompanhamento-especial',
    title: 'Açaí + Acompanhamento Especial',
    subtitle: 'Copo de 500 ml Completo',
    description:
      'Base tradicional com dose generosa de Nutella, Oreo, banana e Leite Ninho sem acréscimo na cobertura.',
    originalPrice: 28.4,
    promoPrice: 23.9,
    variant: 'acai-nutella',
    itemsSummary: '500 ml · Nutella · Oreo · Banana · Leite Ninho',
  },
  {
    id: 'promo-oferta-1l',
    title: 'Oferta Especial 1 Litro',
    subtitle: 'Pote Família 1000 ml',
    description:
      'Um litro inteiro do nosso açaí tradicional acompanhado de Leite Ninho, paçoca, granola e leite condensado.',
    originalPrice: 39.9,
    promoPrice: 31.9,
    variant: 'pote-1l',
    itemsSummary: '1 Litro · Leite Ninho · Granola · Paçoca · Leite condensado',
  },
];
