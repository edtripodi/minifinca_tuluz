import { cn } from "@heroui/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Aparición al entrar en viewport. Cada instancia observa su propio nodo — no
 * hay `querySelectorAll` global, así que un cambio de filtro en la galería no
 * necesita re-observar nada: los nodos nuevos se montan ya observados.
 *
 * Si el visitante pide menos movimiento (o el browser no tiene
 * IntersectionObserver), el contenido aparece de una y el observer no se crea.
 */
export const Reveal = ({ children, className }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      setIsVisible(true);

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-tuluz-out",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-[26px] opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
};
