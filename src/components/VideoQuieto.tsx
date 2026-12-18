"use client";

import { useEffect, useRef } from "react";

/** Vídeo mudo en bucle que solo se reproduce mientras está a la vista.
 *  Con "reducir movimiento" queda detenido en su primer fotograma. */
export default function VideoQuieto({ src, etiqueta, className }: { src: string; etiqueta: string; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.preload = "metadata";
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.preload = "auto";
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  return (
    <video
      ref={video}
      className={className}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      src={encodeURI(src) + "#t=0.1"}
      muted
      loop
      playsInline
      preload="none"
      aria-label={etiqueta}
    />
  );
}
