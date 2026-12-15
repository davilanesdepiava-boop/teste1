import { Instagram } from 'lucide-react';
import { DEMO_WHATSAPP_NUMBER } from '../data/acaiData';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#monte-seu-acai', label: 'Monte seu Açaí' },
  { href: '#promocoes', label: 'Promoções' },
  { href: '#sobre', label: 'Sobre' },
];

export function Footer() {
  const demoWhatsappHref = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá! Estou testando o site demonstrativo da Açaí com Leite Ninhooo.'
  )}`;

  return (
    <footer className="bg-[#230941] text-[#FFF5E8] border-t border-[#C69AEF]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <div className="space-y-3 max-w-sm">
            <a href="#inicio" className="inline-block">
              <BrandLogo inverted />
            </a>
            <p className="text-sm text-[#FFF5E8]/70 leading-relaxed">
              Experiência interativa fictícia para demonstração de design e desenvolvimento web.
            </p>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#FFF5E8]/85"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#C69AEF] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={demoWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp demonstrativo"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.031 2C6.504 2 2.008 6.496 2.008 12.023C2.008 13.792 2.47 15.518 3.348 17.039L2 21.964L7.039 20.642C8.508 21.443 10.161 21.865 11.838 21.865H12.031C17.557 21.865 22.053 17.369 22.053 11.842C22.053 9.17 21.012 6.658 19.123 4.769C17.234 2.88 14.703 2 12.031 2ZM17.875 16.216C17.629 16.906 16.445 17.534 15.881 17.619C15.367 17.696 14.716 17.728 13.998 17.5C13.562 17.361 13.003 17.177 12.288 16.868C9.277 15.568 7.311 12.536 7.161 12.336C7.011 12.137 5.939 10.71 5.939 9.233C5.939 7.756 6.714 7.03 6.989 6.73C7.264 6.43 7.589 6.355 7.789 6.355C7.989 6.355 8.189 6.357 8.364 6.365C8.549 6.374 8.797 6.295 9.041 6.882C9.291 7.482 9.891 8.958 9.966 9.108C10.041 9.258 10.091 9.433 9.991 9.633C9.891 9.833 9.841 9.958 9.691 10.133C9.541 10.308 9.376 10.524 9.241 10.658C9.091 10.808 8.935 10.97 9.11 11.27C9.285 11.57 9.888 12.554 10.78 13.349C11.928 14.373 12.897 14.691 13.197 14.841C13.497 14.991 13.672 14.966 13.847 14.766C14.022 14.566 14.597 13.891 14.797 13.591C14.997 13.291 15.197 13.341 15.472 13.441C15.747 13.541 17.222 14.266 17.522 14.416C17.822 14.566 18.022 14.641 18.097 14.766C18.172 14.891 18.172 15.526 17.875 16.216Z" />
              </svg>
              <span>WhatsApp demo</span>
            </a>

            <a
              href="#sobre"
              aria-label="Instagram fictício @acaicomleiteninhooo.demo"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 text-[#FFF5E8] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#C69AEF]" aria-hidden="true" />
              <span>@acaicomleiteninhooo.demo</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FFF5E8]/60">
          <p>
            Açaí com Leite Ninhooo — Projeto demonstrativo fictício. Preços, combos e contatos exibidos são ilustrativos.
          </p>
          <p>Nenhuma venda ou transação financeira real é efetuada.</p>
        </div>
      </div>
    </footer>
  );
}
