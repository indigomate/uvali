"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect } from "react";

const revealSelector = "[data-reveal]";

export function MotionExperience() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: reduceMotion ? 1000 : 130,
    damping: reduceMotion ? 1000 : 28,
    mass: reduceMotion ? 0.01 : 0.25,
  });

  useEffect(() => {
    if (reduceMotion) return;

    const root = document.documentElement;
    root.classList.add("motion-ready");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelector));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));

    let frame = 0;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(
        ".u-button, .category-feature, .store-badge",
      );
      if (!target) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        target.style.setProperty("--gloss-x", `${x}px`);
        target.style.setProperty("--gloss-y", `${y}px`);
        if (target.classList.contains("category-feature")) {
          const rotateY = ((x / rect.width - 0.5) * 5).toFixed(2);
          const rotateX = ((0.5 - y / rect.height) * 5).toFixed(2);
          target.style.setProperty("--tilt-x", `${rotateX}deg`);
          target.style.setProperty("--tilt-y", `${rotateY}deg`);
        }
      });
    };
    const onPointerOut = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(".category-feature");
      if (!target || target.contains(event.relatedTarget as Node | null)) return;
      target.style.setProperty("--tilt-x", "0deg");
      target.style.setProperty("--tilt-y", "0deg");
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    return () => {
      root.classList.remove("motion-ready");
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, [reduceMotion]);

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: progress }}
      aria-hidden
    />
  );
}
