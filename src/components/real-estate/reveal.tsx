import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const viewport = { once: true, amount: 0.22, margin: "0px 0px -48px 0px" } as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  blur?: boolean;
} & Omit<HTMLMotionProps<"div">, "children">;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  scale,
  blur = false,
  ...props
}: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        x,
        scale: scale ?? 1,
        filter: blur ? "blur(10px)" : "blur(0px)",
      }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: "blur(0px)" }}
      viewport={viewport}
      transition={{ duration: 0.75, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  delay = 0.1,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({
  lines,
  className,
  wordClassName,
  highlightClassName = "text-accent",
}: {
  lines: { words: string[]; highlight?: boolean }[];
  className?: string;
  wordClassName?: string;
  highlightClassName?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <h1 className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line.words.map((word, wi) => (
              <span key={word + wi} className={line.highlight ? highlightClassName : undefined}>
                {word}{" "}
              </span>
            ))}
          </span>
        ))}
      </h1>
    );
  }
  return (
    <h1 className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.words.map((word, wi) => (
            <motion.span
              key={`${li}-${wi}`}
              className={`inline-block ${wordClassName ?? ""} ${line.highlight ? highlightClassName : ""}`}
              initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.55, delay: 0.18 + (li * 3 + wi) * 0.07, ease }}
            >
              {word}
              {wi < line.words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}
