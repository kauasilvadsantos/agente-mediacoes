import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { Mediador } from "../useMediador";

// Mensagem curta no canto da tela.
export function Aviso({ m }: { m: Mediador }) {
  const { toastMessage } = m;

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div 
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="fixed top-5 right-5 z-50 bg-gray-900 text-white text-sm py-3 px-6 rounded-xl shadow-xl flex items-center gap-3 border border-gray-800"
        >
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
