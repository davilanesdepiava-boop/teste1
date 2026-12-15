import { AnimatePresence, motion } from 'motion/react';
import {
  ACAI_BASES,
  BUILDER_TOPPINGS,
  CUP_SIZES,
} from '../data/acaiData';
import { CustomAcaiSelection, IngredientId, ToppingId } from '../types/acai';

interface AcaiCupVisualizerProps {
  selection: CustomAcaiSelection;
}

export function AcaiCupVisualizer({ selection }: AcaiCupVisualizerProps) {
  const sizeObj = CUP_SIZES.find((s) => s.id === selection.sizeId) ?? CUP_SIZES[1];
  const baseObj = ACAI_BASES.find((b) => b.id === selection.baseId) ?? ACAI_BASES[0];

  const hasIngredient = (id: IngredientId) => selection.ingredientIds.includes(id);
  const hasTopping = (id: ToppingId) => selection.toppingIds.includes(id);

  const selectedToppings = BUILDER_TOPPINGS.filter((t) =>
    selection.toppingIds.includes(t.id)
  );

  const showMiddleNinhoLayer = hasIngredient('leite-ninho');
  const showMiddleSweetLayer =
    hasTopping('leite-condensado') || hasTopping('nutella') || hasTopping('creme-avela');

  return (
    <div className="relative flex flex-col items-center justify-center py-4 px-2 select-none">
      {/* Halo decorativo suave atrás do copo */}
      <div
        className="absolute inset-x-10 top-8 bottom-8 rounded-full bg-gradient-to-b from-[#C69AEF]/30 via-[#8B3DD1]/15 to-transparent blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Container escalável conforme o tamanho escolhido */}
      <motion.div
        animate={{ scale: sizeObj.scale }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative w-64 h-80 flex items-center justify-center origin-bottom"
      >
        <svg
          viewBox="0 0 260 320"
          className="w-full h-full drop-shadow-[0_20px_28px_rgba(53,16,95,0.22)] overflow-visible"
          role="img"
          aria-label={`Visualização do copo de ${sizeObj.label} com ${baseObj.name}`}
        >
          <defs>
            <linearGradient id="acaiBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={baseObj.highlightColor} />
              <stop offset="55%" stopColor={baseObj.primaryColor} />
              <stop offset="100%" stopColor={baseObj.secondaryColor} />
            </linearGradient>

            <linearGradient id="cupGlassRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.65)" />
              <stop offset="22%" stopColor="rgba(255,255,255,0.12)" />
              <stop offset="78%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.45)" />
            </linearGradient>

            <linearGradient id="spoonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5E8" />
              <stop offset="100%" stopColor="#C69AEF" />
            </linearGradient>

            <clipPath id="cupBodyClip">
              <path d="M56 112 L204 112 L182 284 C180 293 172 299 162 299 L98 299 C88 299 80 293 78 284 Z" />
            </clipPath>
          </defs>

          {/* Sombra na base */}
          <ellipse cx="130" cy="304" rx="54" ry="9" fill="rgba(53, 16, 95, 0.20)" />

          {/* Colher estilizada atrás da borda */}
          <motion.g
            initial={{ rotate: -6, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <path
              d="M174 34 C178 28 187 30 185 38 L158 124 L148 120 Z"
              fill="url(#spoonGrad)"
              stroke="#6825A5"
              strokeWidth="1.5"
            />
          </motion.g>

          {/* Camada interna do açaí (dentro do copo) */}
          <g clipPath="url(#cupBodyClip)">
            <motion.path
              d="M50 108 L210 108 L190 304 L70 304 Z"
              fill="url(#acaiBaseGrad)"
              animate={{ fill: baseObj.primaryColor }}
              transition={{ duration: 0.35 }}
            />

            {/* Ondas sutis de cremosidade na massa */}
            <path
              d="M54 154 Q95 142 132 154 T206 150 L206 172 Q165 184 128 172 T54 176 Z"
              fill={baseObj.highlightColor}
              opacity="0.35"
            />
            <path
              d="M58 225 Q102 214 140 226 T204 222 L204 246 Q160 256 122 245 T58 248 Z"
              fill={baseObj.secondaryColor}
              opacity="0.45"
            />

            {/* Camada interna visível de Leite Ninho quando selecionado */}
            <AnimatePresence>
              {showMiddleNinhoLayer && (
                <motion.path
                  key="mid-ninho"
                  initial={{ opacity: 0, scaleY: 0.4 }}
                  animate={{ opacity: 0.94, scaleY: 1 }}
                  exit={{ opacity: 0, scaleY: 0.4 }}
                  transition={{ duration: 0.25 }}
                  d="M58 186 Q96 178 130 188 T202 184 L200 206 Q162 214 128 205 T60 208 Z"
                  fill="#FFF8E6"
                />
              )}
            </AnimatePresence>

            {/* Camada interna de calda cremosa se houver Nutella / Leite condensado */}
            <AnimatePresence>
              {showMiddleSweetLayer && (
                <motion.path
                  key="mid-sweet"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 0.88, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  d="M64 246 Q104 256 144 244 T198 249 L196 259 Q152 269 118 258 T66 258 Z"
                  fill={
                    hasTopping('nutella')
                      ? '#4A2616'
                      : hasTopping('creme-avela')
                      ? '#653721'
                      : '#FFF1C9'
                  }
                />
              )}
            </AnimatePresence>

            {/* Morangos ou bananas visíveis pela lateral do copo */}
            <AnimatePresence>
              {hasIngredient('morango') && (
                <motion.g
                  key="side-strawberries"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.22 }}
                >
                  <circle cx="88" cy="142" r="10" fill="#E11D48" />
                  <circle cx="85" cy="140" r="1.2" fill="#FFE4E6" />
                  <circle cx="91" cy="144" r="1.2" fill="#FFE4E6" />
                  <circle cx="170" cy="166" r="9.5" fill="#E11D48" />
                  <circle cx="168" cy="164" r="1.2" fill="#FFE4E6" />
                </motion.g>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {hasIngredient('banana') && (
                <motion.g
                  key="side-bananas"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.22 }}
                >
                  <ellipse cx="152" cy="140" rx="11" ry="7" fill="#FEF08A" stroke="#EAB308" strokeWidth="1" />
                  <ellipse cx="106" cy="218" rx="10" ry="6.5" fill="#FEF08A" stroke="#EAB308" strokeWidth="1" />
                </motion.g>
              )}
            </AnimatePresence>

            {/* Reflexo de vidro lateral */}
            <path d="M68 114 L82 114 L96 294 L84 294 Z" fill="url(#cupGlassRim)" opacity="0.45" />
            <path d="M180 114 L190 114 L173 294 L165 294 Z" fill="rgba(255,255,255,0.20)" />
          </g>

          {/* Topo cremoso do açaí acima da borda */}
          <path
            d="M56 112 C56 84 90 66 130 66 C170 66 204 84 204 112 C192 120 162 124 130 124 C98 124 68 120 56 112 Z"
            fill={baseObj.primaryColor}
          />
          <ellipse cx="130" cy="88" rx="46" ry="14" fill={baseObj.highlightColor} opacity="0.38" />

          {/* INGREDIENTE: Leite Ninho (camada branca cremosa em pó sobre o açaí) */}
          <AnimatePresence>
            {hasIngredient('leite-ninho') && (
              <motion.g
                key="top-leite-ninho"
                initial={{ opacity: 0, y: -12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.9 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <path
                  d="M62 108 C65 82 95 62 130 62 C165 62 195 82 198 108 C180 118 156 121 130 121 C104 121 80 118 62 108 Z"
                  fill="#FFF8E6"
                />
                <ellipse cx="130" cy="76" rx="42" ry="15" fill="#FFFFFF" opacity="0.85" />
                <circle cx="96" cy="84" r="3" fill="#FFFDF7" />
                <circle cx="158" cy="82" r="2.5" fill="#FFFDF7" />
                <circle cx="118" cy="67" r="2" fill="#FFFDF7" />
                <circle cx="144" cy="69" r="2.2" fill="#FFFDF7" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Granola */}
          <AnimatePresence>
            {hasIngredient('granola') && (
              <motion.g
                key="top-granola"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
              >
                <rect x="82" y="88" width="9" height="6" rx="2.5" transform="rotate(-18 82 88)" fill="#C68B3C" />
                <rect x="98" y="76" width="10" height="6" rx="2.5" transform="rotate(12 98 76)" fill="#A96E24" />
                <rect x="118" y="83" width="9" height="5.5" rx="2.5" transform="rotate(-8 118 83)" fill="#D9A05B" />
                <rect x="142" y="77" width="10" height="6" rx="2.5" transform="rotate(22 142 77)" fill="#B5792E" />
                <rect x="160" y="88" width="9" height="6" rx="2.5" transform="rotate(-15 160 88)" fill="#C68B3C" />
                <circle cx="110" cy="96" r="3.2" fill="#8C5819" />
                <circle cx="150" cy="95" r="3" fill="#8C5819" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Banana (rodelas frescas) */}
          <AnimatePresence>
            {hasIngredient('banana') && (
              <motion.g
                key="top-banana"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.25 }}
              >
                <g transform="translate(76, 90) rotate(-14)">
                  <ellipse cx="0" cy="0" rx="12" ry="7.5" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="2.2" fill="#CA8A04" opacity="0.35" />
                </g>
                <g transform="translate(178, 89) rotate(16)">
                  <ellipse cx="0" cy="0" rx="12" ry="7.5" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="2.2" fill="#CA8A04" opacity="0.35" />
                </g>
                <g transform="translate(130, 72)">
                  <ellipse cx="0" cy="0" rx="11" ry="6.8" fill="#FEF9C3" stroke="#EAB308" strokeWidth="1.2" />
                  <circle cx="0" cy="0" r="2" fill="#CA8A04" opacity="0.35" />
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Morango (pedaços frescos com folhas) */}
          <AnimatePresence>
            {hasIngredient('morango') && (
              <motion.g
                key="top-morango"
                initial={{ opacity: 0, y: -12, scale: 0.75 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Morango esquerdo */}
                <g transform="translate(88, 66) rotate(-18)">
                  <path d="M0 -14 C-11 -14 -14 -2 -9 8 C-5 15 0 18 0 18 C0 18 5 15 9 8 C14 -2 11 -14 0 -14 Z" fill="#E11D48" />
                  <path d="M-7 -13 L0 -9 L7 -13 L3 -17 L-3 -17 Z" fill="#22C55E" />
                  <circle cx="-4" cy="-3" r="1" fill="#FFE4E6" />
                  <circle cx="3" cy="0" r="1" fill="#FFE4E6" />
                  <circle cx="-1" cy="7" r="1" fill="#FFE4E6" />
                </g>
                {/* Morango direito */}
                <g transform="translate(166, 67) rotate(20)">
                  <path d="M0 -13 C-10 -13 -13 -2 -8 7 C-4 14 0 17 0 17 C0 17 4 14 8 7 C13 -2 10 -13 0 -13 Z" fill="#F43F5E" />
                  <path d="M-6 -12 L0 -8 L6 -12 L2 -16 L-2 -16 Z" fill="#16A34A" />
                  <circle cx="-3" cy="-2" r="1" fill="#FFE4E6" />
                  <circle cx="4" cy="2" r="1" fill="#FFE4E6" />
                </g>
                {/* Fatia central */}
                <g transform="translate(128, 61)">
                  <path d="M0 -11 C-9 -11 -11 -1 -7 7 C-3 13 0 15 0 15 C0 15 3 13 7 7 C11 -1 9 -11 0 -11 Z" fill="#BE123C" />
                  <path d="M0 -7 C-4 -7 -5 0 -3 5 C-1 8 0 9 0 9 C0 9 1 8 3 5 C5 0 4 -7 0 -7 Z" fill="#FDA4AF" opacity="0.65" />
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Bis (barrinhas de wafer) */}
          <AnimatePresence>
            {hasIngredient('bis') && (
              <motion.g
                key="top-bis"
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <g transform="translate(148, 42) rotate(18)">
                  <rect x="0" y="0" width="15" height="36" rx="2.5" fill="#4A2511" stroke="#2D1508" strokeWidth="1" />
                  <line x1="2" y1="10" x2="13" y2="10" stroke="#784225" strokeWidth="1.5" />
                  <line x1="2" y1="18" x2="13" y2="18" stroke="#784225" strokeWidth="1.5" />
                  <line x1="2" y1="26" x2="13" y2="26" stroke="#784225" strokeWidth="1.5" />
                </g>
                <g transform="translate(104, 48) rotate(-22)">
                  <rect x="0" y="0" width="14" height="32" rx="2.5" fill="#5D3118" stroke="#2D1508" strokeWidth="1" />
                  <line x1="2" y1="10" x2="12" y2="10" stroke="#8C5130" strokeWidth="1.5" />
                  <line x1="2" y1="20" x2="12" y2="20" stroke="#8C5130" strokeWidth="1.5" />
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Oreo */}
          <AnimatePresence>
            {hasIngredient('oreo') && (
              <motion.g
                key="top-oreo"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.25 }}
              >
                <g transform="translate(106, 78) rotate(-14)">
                  <ellipse cx="0" cy="0" rx="13" ry="10" fill="#18181B" />
                  <ellipse cx="0" cy="-2" rx="13" ry="9" fill="#27272A" stroke="#3F3F46" strokeWidth="1" />
                  <path d="M-11 2 Q0 5 11 2" stroke="#F8FAFC" strokeWidth="2.4" fill="none" />
                </g>
                <g transform="translate(154, 82) rotate(22)">
                  <ellipse cx="0" cy="0" rx="11" ry="8.5" fill="#18181B" />
                  <ellipse cx="0" cy="-1.5" rx="11" ry="7.5" fill="#27272A" stroke="#3F3F46" strokeWidth="1" />
                  <path d="M-9 2 Q0 4.5 9 2" stroke="#F8FAFC" strokeWidth="2" fill="none" />
                </g>
                <circle cx="132" cy="96" r="2.2" fill="#18181B" />
                <circle cx="122" cy="99" r="1.8" fill="#27272A" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Paçoca */}
          <AnimatePresence>
            {hasIngredient('pacoca') && (
              <motion.g
                key="top-pacoca"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
              >
                <rect x="86" y="96" width="14" height="10" rx="2" transform="rotate(-10 86 96)" fill="#D49A5A" stroke="#B67837" strokeWidth="1" />
                <rect x="135" y="90" width="13" height="9" rx="2" transform="rotate(12 135 90)" fill="#DDA566" stroke="#B67837" strokeWidth="1" />
                <circle cx="118" cy="102" r="2.5" fill="#C48544" />
                <circle cx="158" cy="101" r="2.2" fill="#C48544" />
                <circle cx="104" cy="92" r="1.8" fill="#E3B37B" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Amendoim */}
          <AnimatePresence>
            {hasIngredient('amendoim') && (
              <motion.g
                key="top-amendoim"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.22 }}
              >
                <ellipse cx="94" cy="104" rx="4.5" ry="3" transform="rotate(20 94 104)" fill="#E3B26B" stroke="#B88035" strokeWidth="0.8" />
                <ellipse cx="144" cy="103" rx="4.5" ry="3" transform="rotate(-25 144 103)" fill="#D9A05B" stroke="#B88035" strokeWidth="0.8" />
                <ellipse cx="168" cy="96" rx="4" ry="2.8" transform="rotate(15 168 96)" fill="#E3B26B" stroke="#B88035" strokeWidth="0.8" />
                <ellipse cx="122" cy="88" rx="4" ry="2.6" transform="rotate(-10 122 88)" fill="#D9A05B" stroke="#B88035" strokeWidth="0.8" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Coco ralado */}
          <AnimatePresence>
            {hasIngredient('coco-ralado') && (
              <motion.g
                key="top-coco"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <rect x="88" y="82" width="8" height="2.2" rx="1" transform="rotate(25 88 82)" fill="#FFFFFF" />
                <rect x="114" y="75" width="9" height="2.2" rx="1" transform="rotate(-18 114 75)" fill="#F8FAFC" />
                <rect x="148" y="86" width="8" height="2.2" rx="1" transform="rotate(14 148 86)" fill="#FFFFFF" />
                <rect x="164" y="80" width="7" height="2.2" rx="1" transform="rotate(-28 164 80)" fill="#F8FAFC" />
                <rect x="102" y="98" width="8" height="2.2" rx="1" transform="rotate(10 102 98)" fill="#FFFFFF" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Gotas de chocolate */}
          <AnimatePresence>
            {hasIngredient('gotas-chocolate') && (
              <motion.g
                key="top-gotas"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.22 }}
              >
                <path d="M98 92 C98 87 104 87 104 92 C104 94.5 98 94.5 98 92 Z" fill="#3B2314" />
                <path d="M126 84 C126 79 132 79 132 84 C132 86.5 126 86.5 126 84 Z" fill="#2A170C" />
                <path d="M152 94 C152 89 158 89 158 94 C158 96.5 152 96.5 152 94 Z" fill="#3B2314" />
                <path d="M112 104 C112 99 118 99 118 104 C118 106.5 112 106.5 112 104 Z" fill="#2A170C" />
                <path d="M168 102 C168 97 174 97 174 102 C174 104.5 168 104.5 168 102 Z" fill="#3B2314" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* INGREDIENTE: Confete */}
          <AnimatePresence>
            {hasIngredient('confete') && (
              <motion.g
                key="top-confete"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.22 }}
              >
                <circle cx="92" cy="86" r="4.2" fill="#EF4444" stroke="#FFF" strokeWidth="0.6" />
                <circle cx="114" cy="91" r="4.2" fill="#3B82F6" stroke="#FFF" strokeWidth="0.6" />
                <circle cx="136" cy="78" r="4.2" fill="#FACC15" stroke="#FFF" strokeWidth="0.6" />
                <circle cx="156" cy="90" r="4.2" fill="#22C55E" stroke="#FFF" strokeWidth="0.6" />
                <circle cx="172" cy="86" r="4.2" fill="#EC4899" stroke="#FFF" strokeWidth="0.6" />
                <circle cx="128" cy="104" r="4" fill="#A855F7" stroke="#FFF" strokeWidth="0.6" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* COBERTURAS (caldas e cremes escorrendo sobre o topo e borda) */}
          <AnimatePresence>
            {selectedToppings.map((topping, index) => {
              const offsetX = index * 6 - (selectedToppings.length - 1) * 3;
              return (
                <motion.g
                  key={topping.id}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  transform={`translate(${offsetX}, 0)`}
                >
                  {/* Fio zig-zag sobre o creme */}
                  <path
                    d="M78 96 Q102 74 124 94 T172 88"
                    fill="none"
                    stroke={topping.drizzleColor}
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M78 96 Q102 74 124 94 T172 88"
                    fill="none"
                    stroke={topping.drizzleHighlight}
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.55"
                  />

                  {/* Escorrido na borda frontal do copo */}
                  <path
                    d={`M${90 + index * 22} 112 L${90 + index * 22} ${
                      144 + (index % 2) * 16
                    } C${90 + index * 22} ${152 + (index % 2) * 16} ${
                      98 + index * 22
                    } ${152 + (index % 2) * 16} ${98 + index * 22} ${
                      144 + (index % 2) * 16
                    } L${98 + index * 22} 112 Z`}
                    fill={topping.drizzleColor}
                  />
                </motion.g>
              );
            })}
          </AnimatePresence>

          {/* Contorno do copo transparente & aro superior */}
          <path
            d="M56 112 L204 112 L182 284 C180 293 172 299 162 299 L98 299 C88 299 80 293 78 284 Z"
            fill="none"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="2.5"
          />
          <ellipse
            cx="130"
            cy="112"
            rx="74"
            ry="11"
            fill="none"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="2.5"
          />

          {/* Gotinhas de condensação externas */}
          <circle cx="84" cy="240" r="1.8" fill="rgba(255,255,255,0.55)" />
          <circle cx="172" cy="196" r="1.5" fill="rgba(255,255,255,0.50)" />
          <circle cx="164" cy="252" r="2" fill="rgba(255,255,255,0.45)" />

          {/* Selo de volume impresso no copo */}
          <g transform="translate(130, 212)">
            <rect
              x="-28"
              y="-14"
              width="56"
              height="28"
              rx="8"
              fill="rgba(255, 245, 232, 0.92)"
              stroke="#6825A5"
              strokeWidth="1.2"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#35105F"
              fontSize="12"
              fontWeight="700"
              fontFamily="Bricolage Grotesque, sans-serif"
            >
              {sizeObj.shortLabel}
            </text>
          </g>
        </svg>
      </motion.div>

      <p className="mt-2 text-xs font-medium text-[#35105F]/65 text-center">
        Visualização ilustrativa em tempo real <span aria-hidden="true">·</span> {sizeObj.label}
      </p>
    </div>
  );
}
