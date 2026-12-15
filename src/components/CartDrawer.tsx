import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CartItem } from '../types/acai';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatBRL,
} from '../utils/formatters';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (uid: string, delta: number) => void;
  onRemoveItem: (uid: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const whatsappMessage = buildWhatsAppOrderMessage(items, customerName, notes);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Carrinho de pedidos"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B0734]/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Painel lateral */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FFF5E8] h-full flex flex-col shadow-2xl border-l border-[#35105F]/15"
          >
            {/* Cabeçalho do carrinho */}
            <div className="px-6 py-5 bg-white border-b border-[#35105F]/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#6825A5]/10 text-[#6825A5] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#35105F]">
                    Seu Pedido
                  </h2>
                  <p className="text-xs text-[#35105F]/65 tabular-nums">
                    {totalCount} {totalCount === 1 ? 'item adicionado' : 'itens adicionados'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar carrinho"
                className="w-10 h-10 rounded-xl border border-[#35105F]/12 text-[#35105F] hover:bg-[#FFF5E8] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lista de itens */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#6825A5]/10 text-[#6825A5] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#35105F]">
                    Seu carrinho está vazio
                  </h3>
                  <p className="mt-1.5 text-sm text-[#35105F]/70 max-w-xs">
                    Escolha uma opção pronta no cardápio ou crie seu copo personalizado no montador.
                  </p>
                  <a
                    href="#monte-seu-acai"
                    onClick={onClose}
                    className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#6825A5] hover:bg-[#8B3DD1] text-white text-sm font-semibold transition-colors"
                  >
                    Montar meu Açaí
                  </a>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#35105F]/65">
                      Itens selecionados
                    </span>
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-xs font-semibold text-[#6825A5] hover:text-[#35105F] underline underline-offset-2 cursor-pointer"
                    >
                      Limpar carrinho
                    </button>
                  </div>

                  {items.map((item) => (
                    <div
                      key={item.uid}
                      className="p-4 rounded-2xl bg-white border border-[#35105F]/10 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-sm text-[#35105F]">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#6825A5] font-medium mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.uid)}
                          aria-label={`Remover ${item.title}`}
                          className="p-1.5 rounded-lg text-[#35105F]/45 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      {item.details && (
                        <div className="text-xs text-[#35105F]/75 space-y-1 bg-[#FFF5E8]/70 rounded-xl p-2.5">
                          <p>
                            <strong className="text-[#35105F]">Base:</strong>{' '}
                            {item.details.baseLabel}
                          </p>
                          <p>
                            <strong className="text-[#35105F]">Acompanhamentos:</strong>{' '}
                            {item.details.ingredients.length > 0
                              ? item.details.ingredients.join(', ')
                              : 'Nenhum'}
                          </p>
                          <p>
                            <strong className="text-[#35105F]">Coberturas:</strong>{' '}
                            {item.details.toppings.length > 0
                              ? item.details.toppings.join(', ')
                              : 'Sem cobertura'}
                          </p>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <div className="inline-flex items-center gap-1 rounded-xl bg-[#FFF5E8] border border-[#35105F]/10 p-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.uid, -1)}
                            aria-label={`Diminuir quantidade de ${item.title}`}
                            className="w-7 h-7 rounded-lg bg-white text-[#35105F] hover:bg-[#6825A5] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-sm font-bold text-[#35105F] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.uid, 1)}
                            aria-label={`Aumentar quantidade de ${item.title}`}
                            className="w-7 h-7 rounded-lg bg-white text-[#35105F] hover:bg-[#6825A5] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="font-display font-bold text-base text-[#35105F] tabular-nums">
                          {formatBRL(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Dados fictícios para compor a mensagem do WhatsApp */}
                  <div className="pt-2 space-y-3">
                    <div>
                      <label
                        htmlFor="demo-customer-name"
                        className="block text-xs font-semibold text-[#35105F] mb-1.5"
                      >
                        Seu nome (fictício para demonstração)
                      </label>
                      <input
                        id="demo-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex: Maria Silva"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#35105F]/15 text-sm text-[#35105F] placeholder:text-[#35105F]/40 focus:outline-none focus:ring-2 focus:ring-[#8B3DD1]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-order-notes"
                        className="block text-xs font-semibold text-[#35105F] mb-1.5"
                      >
                        Observações (opcional)
                      </label>
                      <input
                        id="demo-order-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ex: Mandar colherzinha extra"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#35105F]/15 text-sm text-[#35105F] placeholder:text-[#35105F]/40 focus:outline-none focus:ring-2 focus:ring-[#8B3DD1]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Rodapé do carrinho com subtotal e WhatsApp */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#35105F]/10 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#35105F]/70">
                    <span>Subtotal demonstrativo</span>
                    <span className="tabular-nums">{formatBRL(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#35105F]">
                    <span className="font-display text-base font-bold">Total do pedido</span>
                    <span className="font-display text-2xl font-extrabold text-[#6825A5] tabular-nums">
                      {formatBRL(subtotal)}
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm transition-all duration-150 active:scale-[0.98] shadow-lg shadow-emerald-900/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  {/* Ícone oficial do WhatsApp em SVG */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M12.031 2C6.504 2 2.008 6.496 2.008 12.023C2.008 13.792 2.47 15.518 3.348 17.039L2 21.964L7.039 20.642C8.508 21.443 10.161 21.865 11.838 21.865H12.031C17.557 21.865 22.053 17.369 22.053 11.842C22.053 9.17 21.012 6.658 19.123 4.769C17.234 2.88 14.703 2 12.031 2ZM17.875 16.216C17.629 16.906 16.445 17.534 15.881 17.619C15.367 17.696 14.716 17.728 13.998 17.5C13.562 17.361 13.003 17.177 12.288 16.868C9.277 15.568 7.311 12.536 7.161 12.336C7.011 12.137 5.939 10.71 5.939 9.233C5.939 7.756 6.714 7.03 6.989 6.73C7.264 6.43 7.589 6.355 7.789 6.355C7.989 6.355 8.189 6.357 8.364 6.365C8.549 6.374 8.797 6.295 9.041 6.882C9.291 7.482 9.891 8.958 9.966 9.108C10.041 9.258 10.091 9.433 9.991 9.633C9.891 9.833 9.841 9.958 9.691 10.133C9.541 10.308 9.376 10.524 9.241 10.658C9.091 10.808 8.935 10.97 9.11 11.27C9.285 11.57 9.888 12.554 10.78 13.349C11.928 14.373 12.897 14.691 13.197 14.841C13.497 14.991 13.672 14.966 13.847 14.766C14.022 14.566 14.597 13.891 14.797 13.591C14.997 13.291 15.197 13.341 15.472 13.441C15.747 13.541 17.222 14.266 17.522 14.416C17.822 14.566 18.022 14.641 18.097 14.766C18.172 14.891 18.172 15.526 17.875 16.216Z" />
                  </svg>
                  <span>Finalizar pedido pelo WhatsApp</span>
                </a>

                <p className="text-[11px] text-center text-[#35105F]/60 leading-snug">
                  Ao clicar, o WhatsApp abrirá com a mensagem pronta para um número fictício de demonstração (+55 00 99999-9999). Nenhuma cobrança real é realizada.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
