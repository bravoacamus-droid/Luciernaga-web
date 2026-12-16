"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
    delay?: number;
    y?: number;
};

// Aparición al entrar en pantalla (una sola vez): sube, se enfoca y se ilumina.
// Con "reducir movimiento" activo, MotionConfig desactiva el desplazamiento.
export default function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y, filter: "blur(10px) brightness(1.6)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px) brightness(1)" }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}
