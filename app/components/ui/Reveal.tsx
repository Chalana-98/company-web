"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal = ({ children, className = "", delay = 0 }: Props) => {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });

  return (
    <div ref={ref} className={className} data-reveal={visible} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
};
