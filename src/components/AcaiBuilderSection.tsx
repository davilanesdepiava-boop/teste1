import { Check, RotateCcw, ShoppingBag } from 'lucide-react';
import {
  ACAI_BASES,
  BUILDER_INGREDIENTS,
  BUILDER_TOPPINGS,
  CUP_SIZES,
} from '../data/acaiData';
import {
  AcaiBaseId,
  CupSizeId,
  CustomAcaiSelection,
  IngredientId,
  ToppingId,
} from '../types/acai';
import { formatBRL } from '../utils/formatters';
import { AcaiCupVisualizer } from './AcaiCupVisualizer';

interface AcaiBuilderSectionProps {
  selection: CustomAcaiSelection;
  onChange: (next: CustomAcaiSelection) => void;
  onReset: () => void;
  onAddCustomToCart: (summary: {
    totalPrice: number;
    sizeLabel: string;
    baseLabel: string;
    ingredients: string[];
    toppings: string[];
  }) => void;
}

export function AcaiBuilderSection({
  selection,
  onChange,
  onReset,
  onAddCustomToCart,
}: AcaiBuilderSectionProps) {
  const selectedSize = CUP_SIZES.find((s) => s.id === selection.sizeId) ?? CUP_SIZES[1];
  const selectedBase = ACAI_BASES.find((b) => b.id === selection.baseId) ?? ACAI_BASES[0];

  const selectedIngredients = BUILDER_INGREDIENTS.filter((ing) =>
    selection.ingredientIds.includes(ing.id)
  );
  const selectedToppings = BUILDER_TOPPINGS.filter((top) =>
    selection.toppingIds.includes(top.id)
  );

  const initialPrice = selectedSize.price;
  const extrasPrice =
    selectedIngredients.reduce((acc, item) => acc + item.price, 0) +
    selectedToppings.reduce((acc, item) => acc + item.price, 0);
  const totalPrice = initialPrice + extrasPrice;

  const setSize = (sizeId: CupSizeId) => {
    onChange({ ...selection, sizeId });
  };

  const setBase = (baseId: AcaiBaseId) => {
    onChange({ ...selection, baseId });
  };

  const toggleIngredient = (id: IngredientId) => {
    const exists = selection.ingredientIds.includes(id);
    const ingredientIds = exists
      ? selection.ingredientIds.filter((item) => item !== id)
      : [...selection.ingredientIds, id];
    onChange({ ...selection, ingredientIds });
  };

  const toggleTopping = (id: ToppingId) => {
    const exists = selection.toppingIds.includes(id);
    const toppingIds = exists
      ? selection.toppingIds.filter((item) => item !== id)
      : [...selection.toppingIds, id];
    onChange({ ...selection, toppingIds });
  };

  const handleAdd = () => {
    onAddCustomToCart({
      totalPrice,
      sizeLabel: selectedSize.label,
      baseLabel: selectedBase.name,
      ingredients: selectedIngredients.map((i) => i.name),
      toppings: selectedToppings.map((t) => t.name),
    });
  };

  return (
    <section
      id="monte-seu-acai"
      className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#FFF5E8] border-y border-[#35105F]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-2">
          <p className="text-sm font-semibold text-[#6825A5]">Experiência interativa</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#35105F] tracking-tight [text-wrap:balance]">
            Monte seu Açaí do seu jeito
          </h2>
          <p className="text-sm sm:text-base text-[#35105F]/75">
            Personalize tamanho, base, acompanhamentos e coberturas. O copo ao lado reage em tempo real a cada escolha.
          </p>
        </div>

        {/* Barra compacta no mobile para manter o resumo e acesso rápido ao copo visíveis */}
        <div className="lg:hidden sticky top-16 z-20 mb-6 rounded-2xl bg-[#35105F] text-white px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
          <div className="min-w-0">
            <p className="text-xs text-[#C69AEF] truncate">
              {selectedSize.label} · {selectedIngredients.length} acomp. · {selectedToppings.length} cob.
            </p>
            <p className="font-display text-base font-bold tabular-nums">
              Total: {formatBRL(totalPrice)}
            </p>
          </div>
          <a
            href="#visualizacao-copo"
            className="px-3.5 py-2 rounded-xl bg-[#8B3DD1] hover:bg-[#C69AEF] hover:text-[#35105F] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            Ver copo
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LADO ESQUERDO: PERSONALIZAÇÃO */}
          <div className="lg:col-span-7 space-y-10 order-2 lg:order-1">
            {/* 1. TAMANHO DO COPO */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-[#35105F]">
                  01. Tamanho do copo
                </h3>
                <span className="text-xs font-medium text-[#35105F]/60">
                  Escolha 1 opção
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {CUP_SIZES.map((size, idx) => {
                  const isSelected = selection.sizeId === size.id;
                  const cupHeight = 28 + idx * 6;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSize(size.id)}
                      aria-pressed={isSelected}
                      className={`group flex flex-col items-center text-center p-4 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] ${
                        isSelected
                          ? 'bg-[#6825A5] text-white border-[#6825A5] shadow-md shadow-[#6825A5]/20 -translate-y-0.5'
                          : 'bg-white text-[#35105F] border-[#35105F]/12 hover:border-[#8B3DD1]'
                      }`}
                    >
                      <div className="h-14 flex items-end justify-center mb-2">
                        <svg
                          width="32"
                          height={cupHeight}
                          viewBox="0 0 36 48"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M5 10H31L27 43C26.7 45 25 46 23 46H13C11 46 9.3 45 9 43L5 10Z"
                            fill={isSelected ? '#FFF5E8' : '#C69AEF'}
                            fillOpacity={isSelected ? 0.95 : 0.45}
                            stroke={isSelected ? '#FFFFFF' : '#6825A5'}
                            strokeWidth="2"
                          />
                          <path
                            d="M7 10C7 6 12 3 18 3C24 3 29 6 29 10H7Z"
                            fill={isSelected ? '#C69AEF' : '#6825A5'}
                          />
                        </svg>
                      </div>
                      <span className="font-display font-bold text-base">
                        {size.label}
                      </span>
                      <span
                        className={`text-xs mt-0.5 ${
                          isSelected ? 'text-[#FFF5E8]/80' : 'text-[#35105F]/60'
                        }`}
                      >
                        {size.cupsApprox}
                      </span>
                      <span
                        className={`mt-2 font-bold text-sm tabular-nums ${
                          isSelected ? 'text-[#FFF5E8]' : 'text-[#6825A5]'
                        }`}
                      >
                        {formatBRL(size.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. ESCOLHA A BASE */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-[#35105F]">
                  02. Escolha a base
                </h3>
                <span className="text-xs font-medium text-[#35105F]/60">
                  Inclusa no tamanho
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                {ACAI_BASES.map((base) => {
                  const isSelected = selection.baseId === base.id;
                  return (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() => setBase(base.id)}
                      aria-pressed={isSelected}
                      className={`text-left p-4 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] ${
                        isSelected
                          ? 'bg-[#35105F] text-white border-[#35105F] shadow-md'
                          : 'bg-white text-[#35105F] border-[#35105F]/12 hover:border-[#8B3DD1]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="w-6 h-6 rounded-full border border-white/40 shrink-0"
                          style={{ backgroundColor: base.primaryColor }}
                          aria-hidden="true"
                        />
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#C69AEF]" aria-hidden="true" />
                        )}
                      </div>
                      <span className="block font-display font-bold text-base">
                        {base.name}
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-relaxed ${
                          isSelected ? 'text-[#FFF5E8]/80' : 'text-[#35105F]/65'
                        }`}
                      >
                        {base.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. ESCOLHA OS ACOMPANHAMENTOS */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-[#35105F]">
                  03. Escolha os acompanhamentos
                </h3>
                <span className="text-xs font-medium text-[#35105F]/60">
                  Adicione ou remova livremente
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BUILDER_INGREDIENTS.map((ing) => {
                  const isSelected = selection.ingredientIds.includes(ing.id);
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() => toggleIngredient(ing.id)}
                      aria-pressed={isSelected}
                      className={`flex items-center justify-between gap-2.5 p-3.5 rounded-2xl border text-left transition-all duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] ${
                        isSelected
                          ? 'bg-[#6825A5]/10 border-[#6825A5] text-[#35105F]'
                          : 'bg-white border-[#35105F]/12 text-[#35105F] hover:border-[#8B3DD1]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-4 h-4 rounded-full border border-[#35105F]/20 shrink-0"
                          style={{ backgroundColor: ing.swatchColor }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold truncate">
                            {ing.name}
                          </span>
                          <span className="block text-xs text-[#6825A5] font-medium tabular-nums">
                            {ing.price === 0 ? 'Grátis' : `+ ${formatBRL(ing.price)}`}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#6825A5] text-white'
                            : 'bg-[#FFF5E8] text-[#35105F]/35'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. ESCOLHA AS COBERTURAS */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-[#35105F]">
                  04. Escolha as coberturas
                </h3>
                <span className="text-xs font-medium text-[#35105F]/60">
                  Múltipla escolha
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BUILDER_TOPPINGS.map((top) => {
                  const isSelected = selection.toppingIds.includes(top.id);
                  return (
                    <button
                      key={top.id}
                      type="button"
                      onClick={() => toggleTopping(top.id)}
                      aria-pressed={isSelected}
                      className={`flex items-center justify-between gap-2.5 p-3.5 rounded-2xl border text-left transition-all duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] ${
                        isSelected
                          ? 'bg-[#6825A5]/10 border-[#6825A5] text-[#35105F]'
                          : 'bg-white border-[#35105F]/12 text-[#35105F] hover:border-[#8B3DD1]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-4 h-4 rounded-full border border-[#35105F]/20 shrink-0"
                          style={{ backgroundColor: top.drizzleColor }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <span className="block text-sm font-semibold truncate">
                            {top.name}
                          </span>
                          <span className="block text-xs text-[#6825A5] font-medium tabular-nums">
                            {top.price === 0 ? 'Grátis' : `+ ${formatBRL(top.price)}`}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#6825A5] text-white'
                            : 'bg-[#FFF5E8] text-[#35105F]/35'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* LADO DIREITO: VISUALIZAÇÃO EM TEMPO REAL + RESUMO DO PEDIDO */}
          <div
            id="visualizacao-copo"
            className="lg:col-span-5 lg:sticky lg:top-24 order-1 lg:order-2 scroll-mt-20"
          >
            <div className="rounded-3xl bg-white border border-[#35105F]/12 shadow-xl shadow-[#35105F]/8 overflow-hidden">
              <div className="bg-gradient-to-b from-[#FFF5E8] to-white px-6 pt-6 pb-2 border-b border-[#35105F]/8">
                <div className="flex items-center justify-between text-xs font-semibold text-[#6825A5]">
                  <span>Visualização do Açaí</span>
                  <span>
                    {selectedIngredients.length + selectedToppings.length}{' '}
                    {selectedIngredients.length + selectedToppings.length === 1
                      ? 'camada extra'
                      : 'camadas extras'}
                  </span>
                </div>
                <AcaiCupVisualizer selection={selection} />
              </div>

              {/* RESUMO DO PEDIDO */}
              <div className="p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-[#35105F]">
                  Resumo do pedido
                </h3>

                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#35105F]/65 shrink-0">Tamanho</dt>
                    <dd className="font-semibold text-[#35105F] text-right">
                      {selectedSize.label}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#35105F]/65 shrink-0">Base</dt>
                    <dd className="font-semibold text-[#35105F] text-right">
                      {selectedBase.name}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#35105F]/65 shrink-0">Acompanhamentos</dt>
                    <dd className="font-medium text-[#35105F] text-right">
                      {selectedIngredients.length > 0
                        ? selectedIngredients.map((i) => i.name).join(', ')
                        : 'Nenhum selecionado'}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#35105F]/65 shrink-0">Coberturas</dt>
                    <dd className="font-medium text-[#35105F] text-right">
                      {selectedToppings.length > 0
                        ? selectedToppings.map((t) => t.name).join(', ')
                        : 'Sem cobertura'}
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#35105F]/10 space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#35105F]/70">
                    <span>Preço inicial ({selectedSize.label})</span>
                    <span className="tabular-nums">{formatBRL(initialPrice)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#35105F]/70">
                    <span>Adicionais</span>
                    <span className="tabular-nums">{formatBRL(extrasPrice)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 text-[#35105F]">
                    <span className="font-display text-base font-bold">Total demonstrativo</span>
                    <span className="font-display text-2xl font-extrabold text-[#6825A5] tabular-nums">
                      {formatBRL(totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#35105F]/15 text-[#35105F] hover:bg-[#FFF5E8] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1]"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Limpar montagem</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#6825A5] hover:bg-[#8B3DD1] text-white text-sm font-bold transition-all duration-150 active:scale-[0.98] shadow-md shadow-[#6825A5]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1]"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Adicionar ao carrinho</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
