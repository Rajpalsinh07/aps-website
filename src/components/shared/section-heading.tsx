import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Heading level; sections under a page H1 use h2. */
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
  id,
  tone = "light",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-3 flex items-center gap-3",
            align === "center" && "justify-center",
            tone === "dark" && "text-white/80",
          )}
        >
          <span className="tape-strip" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn("type-h2 font-extrabold", tone === "dark" && "text-white")}>
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-white/80" : "text-slate-text",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
