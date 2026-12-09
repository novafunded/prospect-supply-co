"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

export function Toast({ message, isVisible, onClose }: { message: string, isVisible: boolean, onClose: () => void }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-8 right-8 z-50 bg-[#111111] border border-zinc-700 shadow-2xl rounded-xl p-4 flex items-center gap-4 min-w-[300px]"
        >
          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
            ✓
          </div>
          <div>
            <p className="text-white font-medium">{message}</p>
            <p className="text-zinc-400 text-xs mt-1">Action completed successfully.</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}