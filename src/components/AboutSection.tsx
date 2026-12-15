import { Heart, Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Cremosidade marcante',
    text: 'Textura aveludada pensada para harmonizar com Leite Ninho e caldas artesanais.',
  },
  {
    icon: Layers,
    title: 'Camadas à sua escolha',
    text: 'Cada ingrediente é combinado livremente para refletir exatamente o seu gosto.',
  },
  {
    icon: Heart,
    title: 'Projeto demonstrativo',
    text: 'Experiência fictícia desenvolvida para demonstrar interatividade, design e fluxo de pedido.',
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="py-16 sm:py-24 bg-[#FFF5E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-sm font-semibold text-[#6825A5]">Sobre a marca</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#35105F] tracking-tight leading-tight [text-wrap:balance]">
              Uma experiência roxa, cremosa e criativa do início ao fim
            </h2>
            <p className="text-base sm:text-lg text-[#35105F]/85 leading-relaxed">
              A Açaí com Leite Ninhooo nasceu da combinação perfeita entre cremosidade, sabor e criatividade. Aqui, cada açaí é uma experiência que você monta do seu jeito!
            </p>
            <p className="text-sm text-[#35105F]/65 leading-relaxed">
              Nota de transparência: este site representa uma marca fictícia criada exclusivamente para portfólio e demonstração de desenvolvimento web, sem operação comercial real.
            </p>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#35105F]/10"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#6825A5]/10 text-[#6825A5] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#35105F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#35105F]/75 leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
