"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marca con data-visto cada [data-revelar] cuando entra en pantalla, una sola vez. */
export default function Revelar() {
  const ruta = usePathname();
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-visto", "");
          obs.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    document.querySelectorAll("[data-revelar]:not([data-visto])").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ruta]);
  return null;
}
