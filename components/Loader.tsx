"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useScrollStore } from "@/lib/useScrollStore";

/**
 * Covers the page until the WebGL scene has rendered its first frame,
 * so there's never a flash of unstyled/empty canvas on load.
 */
export default function Loader() {
  const sceneReady = useScrollStore((s) => s.sceneReady);

  return (
    <AnimatePresence>
      {!sceneReady && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, transition: { duration: 0.7, delay: 0.15 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080c]"
          aria-label="Loading"
        >
          <p className="font-mono text-xs uppercase tracking-[0.5em] text-neutral-400">
            Belacel Islem
          </p>
          <div className="mt-6 h-px w-40 overflow-hidden bg-white/10">
            <motion.span
              className="block h-full w-1/3 bg-sky-300/80"
              animate={{ x: ["-100%", "300%"] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
