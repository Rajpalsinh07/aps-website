import { cn } from "@/lib/utils";

/**
 * Marks content for the CSS reveal-on-scroll effect (see globals.css).
 * Visible by default; only hidden-then-revealed when JS is running and the
 * user has not asked for reduced motion. Observer lives in <RevealObserver/>.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  return (
    <Tag
      data-reveal=""
      className={cn(className)}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
