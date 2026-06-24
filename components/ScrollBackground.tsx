'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export function ScrollBackground() {
  const { scrollYProgress } = useScroll();

  // We transition the background color based on scroll progress.
  // We'll use a fixed overlay that sits behind the content but above the base background.
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [
      'rgba(249, 247, 244, 0)',     // transparent initial
      'rgba(31, 123, 74, 0.08)',    // slightly stronger green tint
      'rgba(212, 175, 55, 0.08)',   // slightly stronger gold tint
      'rgba(44, 44, 44, 0.05)',     // slightly stronger charcoal
      'rgba(31, 123, 74, 0.12)',    // even stronger green at bottom
    ]
  );

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none -z-10 transition-colors duration-500"
      style={{ backgroundColor }}
    />
  );
}
