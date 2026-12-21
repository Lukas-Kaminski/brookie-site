"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "span";
  variant?: "rise" | "bite"; // bite = clip-path reveal like a bite mark opening
  rotate?: number;
};

export function Reveal({ children, className, delay = 0, y = 28, as = "div", variant = "rise", rotate = 0 }: Props) {
  const reduce = useReducedMotion();
  const M = motion[as];
  if (reduce) return <M className={className} style={{ rotate }}>{children}</M>;

  if (variant === "bite")
    return (
      <M
        className={className}
        style={{ rotate }}
        initial={{ clipPath: "circle(0% at 50% 60%)" }}
        whileInView={{ clipPath: "circle(75% at 50% 50%)" }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </M>
    );

  return (
    <M
      className={className}
      initial={{ opacity: 0, y, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}
