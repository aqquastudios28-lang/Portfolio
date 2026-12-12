"use client";

import { Icon } from "@/components/ui/Icon";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { DUR, EASE } from "@/lib/motion";

type Shot = { src: string; alt: string };

type LightboxContextType = {
  openLightbox: (src: string, alt: string) => void;
  closeLightbox: () => void;
};

const LightboxContext = createContext<LightboxContextType>({
  openLightbox: () => {},
  closeLightbox: () => {},
});

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Shot | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openLightbox = useCallback((src: string, alt: string) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setCurrent({ src, alt });
  }, []);

  const closeLightbox = useCallback(() => setCurrent(null), []);

  useEffect(() => {
    if (!current) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();

      if (e.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus?.();
    };
  }, [current, closeLightbox]);

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}

      <AnimatePresence>
        {current && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast, ease: EASE }}
            className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-ink/95 p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-10 flex h-12 w-12 items-center justify-center rounded-soft border border-rule bg-surface text-paper transition-colors hover:border-accent hover:text-accent"
              aria-label="Close"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>

            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: DUR.base, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              /* Swipe to dismiss, with rubber-band resistance. */
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.y) > 100 || Math.abs(info.velocity.y) > 500) {
                  closeLightbox();
                }
              }}
              className="max-h-[85vh] max-w-[85vw] rounded-plate object-contain select-none touch-none"
              draggable={false}
            />

            <p className="pill absolute bottom-6 left-1/2 max-w-[80vw] -translate-x-1/2 overflow-hidden text-ellipsis">
              {current.alt}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
}

export function useLightbox() {
  return useContext(LightboxContext);
}
