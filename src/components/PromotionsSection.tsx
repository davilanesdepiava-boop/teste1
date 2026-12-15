import { Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_ACAI_IMAGE, PROMO_ITEMS } from '../data/acaiData';
import { PromoItem } from '../types/acai';
import { formatBRL } from '../utils/formatters';
import { SafeImage } from './SafeImage';

interface PromotionsSectionProps {
  onAddPromoToCart: (promo: PromoItem) => void;
}

const PROMO_IMAGES: Record<PromoItem['variant'], string> = {
  'combo-duplo': '/src/assets/images/menu_acai_leite_ninho_1797291974141.jpg',
  'acai-nutella': '/src/assets/images/menu_acai_sensacao_1797291974463.jpg',
  'pote-1l': HERO_ACAI_IMAGE,
};

export function PromotionsSection({ onAddPromoToCart }: PromotionsSectionProps) {
  return (
    <section id="promocoes" className="py-16 sm:py-24 bg-[#35105F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-2">
          <p className="text-sm font-semibold text-[#C69AEF]">
            Ofertas fictícias · Valores demonstrativos
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
            Promoções especiais da semana
          </h2>
          <p className="text-sm sm:text-base text-[#FFF5E8]/80">
            Combos preparados para demonstrar múltiplos itens e descontos no carrinho.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {PROMO_ITEMS.map((promo, idx) => {
            const savings = promo.originalPrice - promo.promoPrice;
            return (
              <motion.article
                key={promo.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col rounded-3xl bg-[#451779] border border-[#C69AEF]/20 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#C69AEF]/45 hover:shadow-2xl hover:shadow-[#190433]/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2A0B4D]">
                  <SafeImage
                    src={PROMO_IMAGES[promo.variant]}
                    alt={promo.title}
                    fallbackTitle={promo.title}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#35105F]/90 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-3 left-5 right-5 text-xs font-semibold text-[#FFF5E8]">
                    {promo.subtitle} <span aria-hidden="true">·</span> Economia de {formatBRL(savings)}
                  </p>
                </div>

                <div className="flex-1 flex flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-white">
                    {promo.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#FFF5E8]/80 leading-relaxed flex-1">
                    {promo.description}
                  </p>

                  <p className="mt-4 text-xs text-[#C69AEF] font-medium">
                    {promo.itemsSummary}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/12 flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-xs text-[#FFF5E8]/55 line-through tabular-nums">
                        {formatBRL(promo.originalPrice)}
                      </span>
                      <span className="font-display text-2xl font-extrabold text-[#FFF5E8] tabular-nums">
                        {formatBRL(promo.promoPrice)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddPromoToCart(promo)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFF5E8] hover:bg-white text-[#35105F] text-sm font-bold transition-all duration-150 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69AEF]"
                    >
                      <Plus className="w-4 h-4 text-[#6825A5]" aria-hidden="true" />
                      <span>Adicionar ao pedido</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
