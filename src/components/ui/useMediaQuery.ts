"use client";

import { useSyncExternalStore } from "react";

/** Media query reactiva. En el servidor devuelve false (se asume celular). */
export default function useMediaQuery(query: string) {
    return useSyncExternalStore(
        (onChange) => {
            const mql = window.matchMedia(query);
            mql.addEventListener("change", onChange);
            return () => mql.removeEventListener("change", onChange);
        },
        () => window.matchMedia(query).matches,
        () => false
    );
}
