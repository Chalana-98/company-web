"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface IconTextCardProps {
  title: string;
  content: string;
  icon: React.ReactNode;
}

function IconTextCard({ title, content, icon }: IconTextCardProps) {
  const reduced = useReducedMotion();
  return (
    <motion.article className="benefit" whileHover={reduced ? undefined : { y: -5 }}>
      <span>{icon}</span>
      <div><h3>{title}</h3><p>{content}</p></div>
    </motion.article>
  );
}

export default IconTextCard;
