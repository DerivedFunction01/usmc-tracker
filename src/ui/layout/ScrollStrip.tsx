import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export interface ScrollEdgeState {
  canScrollLeft: boolean;
  canScrollRight: boolean;
}

export function useScrollEdges<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [edges, setEdges] = useState<ScrollEdgeState>({ canScrollLeft: false, canScrollRight: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setEdges({
      canScrollLeft: el.scrollLeft > 1,
      canScrollRight: maxScroll > 1 && el.scrollLeft < maxScroll - 1,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(update);
      ro.observe(el);
    }
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro?.disconnect();
    };
  }, [update]);

  return { ref, ...edges };
}

export interface ScrollStripProps {
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

export function ScrollStrip({ ariaLabel, className = "", children }: ScrollStripProps) {
  const { ref, canScrollLeft, canScrollRight } = useScrollEdges<HTMLDivElement>();
  const cls = [
    "ui-scroll-strip",
    canScrollLeft ? "has-fade-left" : "",
    canScrollRight ? "has-fade-right" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      ref={ref}
      className={cls}
      aria-label={ariaLabel}
      data-can-scroll-left={canScrollLeft ? "true" : "false"}
      data-can-scroll-right={canScrollRight ? "true" : "false"}
    >
      {children}
    </div>
  );
}
