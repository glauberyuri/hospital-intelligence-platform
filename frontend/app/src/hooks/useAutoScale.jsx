import { useEffect, useRef } from "react";

/** Escala um stage 1920x1080 para caber em qualquer tela mantendo proporção. */
export function useAutoScale(width = 1920, height = 1080) {
  const ref = useRef(null);
  useEffect(() => {
    const apply = () => {
      const el = ref.current;
      if (!el) return;
      const s = Math.min(window.innerWidth / width, window.innerHeight / height);
      el.style.transform = `translate(-50%, -50%) scale(${s})`;
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [width, height]);
  return ref;
}
