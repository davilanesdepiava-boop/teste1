/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AcaiBuilderSection } from './components/AcaiBuilderSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { PromotionsSection } from './components/PromotionsSection';
import { ToastNotification } from './components/ToastNotification';
import { CartItem, CustomAcaiSelection, MenuItem, PromoItem } from './types/acai';

const CART_STORAGE_KEY = 'acai_leite_ninhooo_cart_v1';

const DEFAULT_BUILDER_SELECTION: CustomAcaiSelection = {
  sizeId: '500ml',
  baseId: 'tradicional',
  ingredientIds: ['leite-ninho', 'morango'],
  toppingIds: ['leite-condensado'],
};

const EMPTY_BUILDER_SELECTION: CustomAcaiSelection = {
  sizeId: '500ml',
  baseId: 'tradicional',
  ingredientIds: [],
  toppingIds: [],
};

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [builderSelection, setBuilderSelection] = useState<CustomAcaiSelection>(
    DEFAULT_BUILDER_SELECTION
  );
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignora erro caso localStorage esteja indisponível
    }
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const triggerToast = () => {
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  };

  const addMenuItemToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.uid === item.id);
      if (existing) {
        return prev.map((c) =>
          c.uid === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          uid: item.id,
          kind: 'menu',
          title: item.name,
          subtitle: `${item.category} · ${item.volumeLabel}`,
          unitPrice: item.price,
          quantity: 1,
          image: item.image,
        },
      ];
    });
    triggerToast();
  };

  const addPromoToCart = (promo: PromoItem) => {
    setCartItems((prev) => {
      const existing = prev.find((c) => c.uid === promo.id);
      if (existing) {
        return prev.map((c) =>
          c.uid === promo.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          uid: promo.id,
          kind: 'promo',
          title: promo.title,
          subtitle: promo.itemsSummary,
          unitPrice: promo.promoPrice,
          quantity: 1,
        },
      ];
    });
    triggerToast();
  };

  const addCustomToCart = (summary: {
    totalPrice: number;
    sizeLabel: string;
    baseLabel: string;
    ingredients: string[];
    toppings: string[];
  }) => {
    const signatureKey = JSON.stringify({
      size: summary.sizeLabel,
      base: summary.baseLabel,
      ingredients: [...summary.ingredients].sort(),
      toppings: [...summary.toppings].sort(),
    });
    const uid = `custom-${signatureKey}`;

    setCartItems((prev) => {
      const existing = prev.find((c) => c.uid === uid);
      if (existing) {
        return prev.map((c) =>
          c.uid === uid ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          uid,
          kind: 'custom',
          title: `Açaí Personalizado (${summary.sizeLabel})`,
          subtitle: summary.baseLabel,
          unitPrice: summary.totalPrice,
          quantity: 1,
          details: {
            sizeLabel: summary.sizeLabel,
            baseLabel: summary.baseLabel,
            ingredients: summary.ingredients,
            toppings: summary.toppings,
          },
        },
      ];
    });
    triggerToast();
  };

  const handleCustomizePreset = (preset: CustomAcaiSelection) => {
    setBuilderSelection(preset);
    const el = document.getElementById('monte-seu-acai');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateQuantity = (uid: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.uid === uid ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (uid: string) => {
    setCartItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF5E8] text-[#240B42]">
        <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main className="flex-1">
          <HeroSection />

          <MenuSection
            onAddToCart={addMenuItemToCart}
            onCustomizePreset={handleCustomizePreset}
          />

          <AcaiBuilderSection
            selection={builderSelection}
            onChange={setBuilderSelection}
            onReset={() => setBuilderSelection(EMPTY_BUILDER_SELECTION)}
            onAddCustomToCart={addCustomToCart}
          />

          <PromotionsSection onAddPromoToCart={addPromoToCart} />

          <AboutSection />
        </main>

        <Footer />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        <ToastNotification
          visible={toastVisible}
          message="Delícia adicionada ao carrinho!"
        />
      </div>
    </MotionConfig>
  );
}
