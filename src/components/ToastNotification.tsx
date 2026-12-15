import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ToastNotificationProps {
  visible: boolean;
  message: string;
}

export function ToastNotification({ visible, message }: ToastNotificationProps) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 pointer-events-none"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#35105F] text-white shadow-xl shadow-[#35105F]/30 border border-[#C69AEF]/35"
          >
            <span className="w-7 h-7 rounded-full bg-[#8B3DD1] flex items-center justify-center shrink-0">
              <Check className="w-4 h-4 text-white" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold whitespace-nowrap">{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
