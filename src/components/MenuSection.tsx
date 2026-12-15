import { useState } from 'react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../data/acaiData';
import { CustomAcaiSelection, MenuItem } from '../types/acai';
import { formatBRL } from '../utils/formatters';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  onCustomizePreset: (preset: CustomAcaiSelection) => void;
}

type CategoryFilter = 'Todos' | 'Clássicos' | 'Cremosos' | 'Especiais';
const CATEGORIES: CategoryFilter[] = ['Todos', 'Clássicos', 'Cremosos', 'Especiais'];

export function MenuSection({ onAddToCart, onCustomizePreset }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todos');

  const filteredItems =
    selectedCategory === 'Todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="cardapio" className="py-16 sm:py-24 bg-[#FFF5E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#6825A5]">Cardápio demonstrativo</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#35105F] tracking-tight [text-wrap:balance]">
              Nossos copos mais pedidos
            </h2>
            <p className="text-sm sm:text-base text-[#35105F]/75">
              Combinações prontas com valores fictícios para demonstração. Adicione direto ao pedido ou abra no montador.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar cardápio por categoria"
            className="inline-flex items-center gap-1 p-1.5 rounded-2xl bg-white border border-[#35105F]/10 self-start md:self-auto overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] ${
                    active
                      ? 'bg-[#6825A5] text-white shadow-sm'
                      : 'text-[#35105F]/70 hover:text-[#35105F] hover:bg-[#FFF5E8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-white rounded-3xl border border-[#35105F]/10 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#35105F]/10"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7EBDC]">
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  fallbackTitle={item.name}
                  className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex-1 flex flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#6825A5]">
                  <span>
                    {item.category} <span aria-hidden="true">·</span> {item.volumeLabel}
                  </span>
                  <span className="text-[#35105F]/55">Preço ilustrativo</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[#35105F]">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm text-[#35105F]/75 leading-relaxed flex-1">
                  {item.description}
                </p>

                <div className="mt-6 pt-4 border-t border-[#35105F]/10 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-xs text-[#35105F]/55">Valor</span>
                    <span className="font-display text-xl font-bold text-[#35105F] tabular-nums">
                      {formatBRL(item.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onCustomizePreset(item.presetConfig)}
                      title="Abrir esta receita no montador"
                      aria-label={`Personalizar ${item.name}`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#35105F]/15 text-[#6825A5] hover:bg-[#C69AEF]/20 hover:border-[#8B3DD1] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1]"
                    >
                      <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6825A5] hover:bg-[#8B3DD1] text-white text-sm font-semibold transition-all duration-150 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1]"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Adicionar ao pedido</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
