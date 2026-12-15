export type CupSizeId = '300ml' | '500ml' | '800ml' | '1l';

export type AcaiBaseId = 'tradicional' | 'banana' | 'morango';

export type IngredientId =
  | 'leite-ninho'
  | 'morango'
  | 'banana'
  | 'granola'
  | 'pacoca'
  | 'confete'
  | 'oreo'
  | 'bis'
  | 'coco-ralado'
  | 'gotas-chocolate'
  | 'amendoim';

export type ToppingId =
  | 'leite-condensado'
  | 'nutella'
  | 'calda-chocolate'
  | 'calda-morango'
  | 'creme-avela'
  | 'mel';

export interface CupSizeOption {
  id: CupSizeId;
  label: string;
  shortLabel: string;
  price: number;
  scale: number;
  cupsApprox: string;
}

export interface AcaiBaseOption {
  id: AcaiBaseId;
  name: string;
  description: string;
  primaryColor: string;
  secondaryColor: string;
  highlightColor: string;
}

export interface BuilderIngredientOption {
  id: IngredientId;
  name: string;
  price: number;
  category: 'fruta' | 'cremoso' | 'crocante';
  swatchColor: string;
}

export interface BuilderToppingOption {
  id: ToppingId;
  name: string;
  price: number;
  drizzleColor: string;
  drizzleHighlight: string;
}

export interface CustomAcaiSelection {
  sizeId: CupSizeId;
  baseId: AcaiBaseId;
  ingredientIds: IngredientId[];
  toppingIds: ToppingId[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'Clássicos' | 'Cremosos' | 'Especiais';
  description: string;
  price: number;
  volumeLabel: string;
  image: string;
  presetConfig: CustomAcaiSelection;
}

export interface PromoItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  originalPrice: number;
  promoPrice: number;
  variant: 'combo-duplo' | 'acai-nutella' | 'pote-1l';
  itemsSummary: string;
}

export interface CartItem {
  uid: string;
  kind: 'menu' | 'promo' | 'custom';
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  details?: {
    sizeLabel: string;
    baseLabel: string;
    ingredients: string[];
    toppings: string[];
  };
}
