"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactElement } from "react";

type CleoHeroProps = {
  /** Classes extras aplicadas ao wrapper raiz, para composição no layout. */
  className?: string;
};

/** Deslocamento máximo do parallax, em pixels, para cada eixo. */
const MAX_PARALLAX_X = 12;
const MAX_PARALLAX_Y = 8;

function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Mascote animado do hero ("Cléo"). Quatro camadas de movimento, todas
 * exclusivamente em `transform` / `opacity` / `filter`:
 *
 *  1. Flutuação vertical  — keyframe `float`      (6s)  na camada mais interna.
 *  2. Inclinação          — keyframe `tilt`       (7s)  na camada intermediária.
 *  3. Glow de contato     — keyframe `glowPulse`  (6s, contra-fase da flutuação).
 *  4. Parallax de mouse   — CSS custom properties atualizadas via `mousemove`
 *                           + `requestAnimationFrame`, numa camada própria.
 *
 * Flutuação/inclinação e parallax vivem em elementos aninhados distintos: cada
 * um controla seu próprio `transform`, sem que um sobrescreva o outro.
 */
export function CleoHero({ className }: CleoHeroProps): ReactElement {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Sem cursor no mobile: abaixo de `md` o listener de parallax nem é montado.
    const pointerQuery = window.matchMedia("(min-width: 768px)");

    const syncReducedMotion = (): void => setReducedMotion(motionQuery.matches);
    syncReducedMotion();

    let detachParallax: (() => void) | null = null;

    const attachParallax = (): void => {
      const root = rootRef.current;
      if (!root || motionQuery.matches || !pointerQuery.matches) return;

      const handlePointerMove = (event: MouseEvent): void => {
        if (frameRef.current !== null) return; // throttle: um update por frame
        frameRef.current = window.requestAnimationFrame(() => {
          frameRef.current = null;
          const nx = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
          const ny = clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1);
          root.style.setProperty("--cleo-px", `${(nx * MAX_PARALLAX_X).toFixed(2)}px`);
          root.style.setProperty("--cleo-py", `${(ny * MAX_PARALLAX_Y).toFixed(2)}px`);
        });
      };

      window.addEventListener("mousemove", handlePointerMove, { passive: true });

      detachParallax = (): void => {
        window.removeEventListener("mousemove", handlePointerMove);
        if (frameRef.current !== null) {
          window.cancelAnimationFrame(frameRef.current);
          frameRef.current = null;
        }
        root.style.removeProperty("--cleo-px");
        root.style.removeProperty("--cleo-py");
      };
    };

    const resync = (): void => {
      syncReducedMotion();
      detachParallax?.();
      detachParallax = null;
      attachParallax();
    };

    resync();
    motionQuery.addEventListener("change", resync);
    pointerQuery.addEventListener("change", resync);

    return () => {
      motionQuery.removeEventListener("change", resync);
      pointerQuery.removeEventListener("change", resync);
      detachParallax?.();
    };
  }, []);

  const continuous = reducedMotion ? undefined : ("transform" as const);

  return (
    <div ref={rootRef} className={cx("relative mx-auto w-fit", className)}>
      {/* Camada de parallax — transform isolada, suavizada por transition. */}
      <div
        className="relative"
        style={{
          transform: reducedMotion
            ? undefined
            : "translate3d(var(--cleo-px, 0px), var(--cleo-py, 0px), 0)",
          transition: "transform 300ms ease-out",
          willChange: continuous,
        }}
      >
        {/* Glow de contato no chão — anima em contra-fase com a flutuação. */}
        <span
          aria-hidden
          className={cx(
            "pointer-events-none absolute inset-x-0 -bottom-5 mx-auto h-6 w-4/5 rounded-[50%] bg-[#22D3EE]",
            "animate-glow-pulse motion-reduce:animate-none",
          )}
          style={{
            filter: "blur(18px)",
            opacity: reducedMotion ? 0.42 : undefined,
            willChange: reducedMotion ? undefined : "transform, opacity",
          }}
        />

        {/* Camada de inclinação — apenas rotate. */}
        <div
          className="animate-tilt motion-reduce:animate-none"
          style={{ willChange: continuous }}
        >
          {/* Camada de flutuação — apenas translateY. */}
          <div
            className="animate-float motion-reduce:animate-none"
            style={{ willChange: continuous }}
          >
            <Image
              src="/cleo/01-hero/cleo-hero-acenando.png"
              alt="Cléo, o mascote do Classes Control, acenando"
              width={523}
              height={630}
              priority
              sizes="(max-width: 768px) 220px, 260px"
              className="h-auto w-[220px] max-w-[300px] select-none md:w-[260px]"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
