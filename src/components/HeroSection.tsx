import { ArrowDown, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_ACAI_IMAGE } from '../data/acaiData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#35105F] via-[#531B88] to-[#6825A5] text-white"
    >
      {/* Partículas roxas sutis e decorações flutuantes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#8B3DD1]/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-[#C69AEF]/20 blur-3xl" />

        {/* Partículas roxas suaves */}
        <span className="animate-float-gentle absolute top-16 left-[8%] w-3 h-3 rounded-full bg-[#C69AEF]/45" />
        <span className="animate-float-slow absolute top-36 left-[44%] w-2.5 h-2.5 rounded-full bg-[#FFF5E8]/40" />
        <span className="animate-float-gentle absolute bottom-20 left-[18%] w-4 h-4 rounded-full bg-[#8B3DD1]/70 border border-[#C69AEF]/40" />
        <span className="animate-float-slow absolute top-20 right-[8%] w-3.5 h-3.5 rounded-full bg-[#C69AEF]/55" />

        {/* Estrelinhas discretas */}
        <svg
          className="animate-float-slow absolute top-24 left-[48%] w-5 h-5 text-[#FFF5E8]/70 hidden md:block"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
        <svg
          className="animate-float-gentle absolute bottom-16 right-[46%] w-4 h-4 text-[#C69AEF]/80 hidden md:block"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>

        {/* Pequenos morangos estilizados flutuando discretamente */}
        <svg
          className="animate-float-slow absolute bottom-14 left-[42%] w-8 h-8 opacity-80 hidden lg:block"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path d="M16 7C11 7 8 11 9 17C10 23 13.5 27 16 27C18.5 27 22 23 23 17C24 11 21 7 16 7Z" fill="#E11D48" />
          <path d="M12 7.5C13.5 5 18.5 5 20 7.5L16 9.5L12 7.5Z" fill="#22C55E" />
          <circle cx="13" cy="14" r="0.8" fill="#FFF5E8" />
          <circle cx="18" cy="15" r="0.8" fill="#FFF5E8" />
          <circle cx="15.5" cy="19.5" r="0.8" fill="#FFF5E8" />
        </svg>
        <svg
          className="animate-float-gentle absolute top-14 right-[44%] w-7 h-7 opacity-75 hidden lg:block"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path d="M16 7C11 7 8 11 9 17C10 23 13.5 27 16 27C18.5 27 22 23 23 17C24 11 21 7 16 7Z" fill="#FB7185" />
          <path d="M12 7.5C13.5 5 18.5 5 20 7.5L16 9.5L12 7.5Z" fill="#4ADE80" />
          <circle cx="14" cy="15" r="0.8" fill="#FFF5E8" />
          <circle cx="17.5" cy="17.5" r="0.8" fill="#FFF5E8" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-sm font-medium text-[#C69AEF] tracking-wide">
              Açaiteria demonstrativa · Personalização em tempo real
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Seu momento mais cremoso começa aqui!
            </h1>

            <p className="text-base sm:text-lg text-[#FFF5E8]/90 max-w-xl leading-relaxed">
              Escolha seus acompanhamentos favoritos e monte o açaí perfeito para você!
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#monte-seu-acai"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#FFF5E8] text-[#35105F] font-bold text-base hover:bg-white transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] shadow-lg shadow-[#1C0635]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69AEF]"
              >
                <SlidersHorizontal className="w-5 h-5 text-[#6825A5]" aria-hidden="true" />
                <span>Monte seu Açaí</span>
              </a>

              <a
                href="#cardapio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#8B3DD1]/35 hover:bg-[#8B3DD1]/55 text-white border border-[#C69AEF]/35 font-semibold text-base transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69AEF]"
              >
                <span>Ver cardápio</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-4 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#FFF5E8]/80">
              <span>4 tamanhos de copo</span>
              <span aria-hidden="true" className="text-[#C69AEF]">·</span>
              <span>11 acompanhamentos</span>
              <span aria-hidden="true" className="text-[#C69AEF]">·</span>
              <span>6 coberturas cremosas</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#2A0B4D] p-2 sm:p-3 shadow-2xl shadow-[#18042E]/45 border border-[#C69AEF]/20">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden">
                <SafeImage
                  src={HERO_ACAI_IMAGE}
                  alt="Copo cremoso de açaí com Leite Ninho, morangos frescos, leite condensado e granola"
                  fallbackTitle="Açaí com Leite Ninho, Morango e Leite Condensado"
                  className="w-full h-full"
                />
              </div>
              <div className="mt-3 px-2 pb-1 flex items-center justify-between text-xs sm:text-sm text-[#FFF5E8]/85">
                <span className="font-medium">Copo assinatura · Leite Ninho &amp; Morango</span>
                <span className="font-semibold text-[#C69AEF] tabular-nums">A partir de R$ 14,90</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
