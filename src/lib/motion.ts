export const easeOut = [0.16, 1, 0.3, 1] as const;

export const springSnappy = { type: "spring" as const, stiffness: 380, damping: 32 };

export const springSoft = { type: "spring" as const, stiffness: 120, damping: 22, mass: 0.8 };

export const fadeUpItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

export const lineGrow = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: easeOut, delay: 0.12 },
  },
};

/** Shared in-view trigger for section cards / lists */
export const viewportOnce = { once: true, margin: "-70px" as const };

type FadeUpInViewOptions = {
  index?: number;
  distance?: number;
  duration?: number;
  stagger?: number;
  /** Extra delay before the index-based stagger (e.g. 0.15 after a heading). */
  delayBase?: number;
  /** Default `"y"` — rise up. Use `"x"` for left-to-right reveals. */
  axis?: "x" | "y";
};

/**
 * Reduce-aware props for a simple fade-up (or fade-from-side) reveal.
 * Spread onto a `motion.*` element with `whileInView`.
 */
export function fadeUpInView(reduce: boolean | null, options?: FadeUpInViewOptions) {
  const index = options?.index ?? 0;
  const distance = options?.distance ?? 24;
  const duration = options?.duration ?? 0.65;
  const stagger = options?.stagger ?? 0.06;
  const delayBase = options?.delayBase ?? 0;
  const axis = options?.axis ?? "y";

  const hidden =
    axis === "x"
      ? ({ opacity: 0, x: -distance } as const)
      : ({ opacity: 0, y: distance } as const);
  const visible =
    axis === "x"
      ? ({ opacity: 1, x: 0 } as const)
      : ({ opacity: 1, y: 0 } as const);

  return {
    initial: (reduce ? false : hidden) as false | typeof hidden,
    whileInView: visible,
    viewport: viewportOnce,
    transition: {
      duration: reduce ? 0 : duration,
      delay: reduce ? 0 : delayBase + index * stagger,
      ease: easeOut,
    },
  };
}

/**
 * Reveal-in-view with a subtle scale settle — a distinct "voice" from the
 * fade-up used elsewhere, so card sections don't all animate identically.
 */
export function scaleInView(reduce: boolean | null, options?: FadeUpInViewOptions) {
  const index = options?.index ?? 0;
  const duration = options?.duration ?? 0.6;
  const stagger = options?.stagger ?? 0.08;
  const delayBase = options?.delayBase ?? 0;

  const hidden = { opacity: 0, scale: 0.94, y: 12 } as const;
  const visible = { opacity: 1, scale: 1, y: 0 } as const;

  return {
    initial: (reduce ? false : hidden) as false | typeof hidden,
    whileInView: visible,
    viewport: viewportOnce,
    transition: {
      duration: reduce ? 0 : duration,
      delay: reduce ? 0 : delayBase + index * stagger,
      ease: easeOut,
    },
  };
}
