import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#monte-seu-acai', label: 'Monte seu Açaí' },
  { href: '#promocoes', label: 'Promoções' },
  { href: '#sobre', label: 'Sobre' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFF5E8]/95 backdrop-blur-md border-b border-[#35105F]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#inicio"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] rounded-lg"
          aria-label="Açaí com Leite Ninhooo - Ir para o início"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#35105F]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#6825A5] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#8B3DD1] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#35105F]/12 text-[#35105F] hover:border-[#8B3DD1] hover:text-[#6825A5] transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 rounded-full bg-[#8B3DD1] text-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#monte-seu-acai"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#6825A5] hover:bg-[#8B3DD1] text-white text-sm font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1]"
          >
            Monte seu Açaí
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#35105F]/12 text-[#35105F] hover:border-[#8B3DD1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DD1] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu móvel"
          className="lg:hidden bg-[#FFF5E8] border-t border-[#35105F]/10 px-4 py-4 space-y-2 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="block px-4 py-3 rounded-xl text-base font-semibold text-[#35105F] hover:bg-[#6825A5]/10 hover:text-[#6825A5] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#monte-seu-acai"
            onClick={handleNavClick}
            className="block w-full text-center px-4 py-3 rounded-xl bg-[#6825A5] text-white font-semibold hover:bg-[#8B3DD1] transition-colors mt-2"
          >
            Monte seu Açaí agora
          </a>
        </nav>
      )}
    </header>
  );
}
