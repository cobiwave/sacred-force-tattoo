"use client";

import clsx from "clsx";
import { useRef } from "react";
import { motion, revealTimeline, useMotion } from "@/app/_lib/motion";
import styles from "./Intro.module.css";

/** Turns the words between *asterisks* into <em>. */
function withEmphasis(text: string) {
  return text
    .split(/\*([^*]+)\*/)
    .map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part));
}

export function Intro({ title }: { title: string }) {
  const containerRef = useRef<HTMLElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  useMotion(containerRef, {
    full: () => {
      revealTimeline(containerRef.current)
        .from(kickerRef.current, { autoAlpha: 0, y: 16 })
        .from(
          [copyRef.current, linkRef.current],
          { y: motion.y, autoAlpha: 0, stagger: motion.stagger.items },
          "<0.2",
        );
    },
  });

  return (
    <section
      ref={containerRef}
      data-reveal
      id="intro"
      className={styles.intro}
      aria-labelledby="intro-title"
    >
      <div className="container">
        <p ref={kickerRef} className={clsx("mono", styles.kicker)}>01 — EL ESTUDIO</p>
        <div ref={copyRef} className={styles.copy}>
          <h2 id="intro-title">{withEmphasis(title)}</h2>
          <p>
            Nuestro equipo acompaña cada proyecto de principio a fin para
            llevarlo a la piel con atención y criterio.
          </p>
        </div>
        <a ref={linkRef} className={clsx("mono", styles.link)} href="#equipo">
          CONOCÉ AL EQUIPO <span>↘</span>
        </a>
      </div>
    </section>
  );
}
