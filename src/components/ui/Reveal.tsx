"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
    delay?: number;
    y?: number;
};

// Aparición sobria al entrar en pantalla (una sola vez). Con "reducir
// movimiento" activo, MotionConfig desactiva el desplazamiento.
export default function Reveal({ delay = 0, y = 16, children, ...rest }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}
