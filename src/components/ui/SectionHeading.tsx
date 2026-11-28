interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  alignment = "center",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = alignment === "center";

  return (
    <div
      className={`space-y-2.5 sm:space-y-3 ${isCenter ? "text-center max-w-3xl mx-auto" : "max-w-2xl text-left"} ${className}`}
    >
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 ${isCenter ? "justify-center" : "justify-start"}`}>
          <span className={`w-5 sm:w-6 h-[1.5px] ${isDark ? "bg-gold" : "bg-gold-dark"}`} aria-hidden="true" />
          <span className={`text-[10px] xs:text-xs font-semibold tracking-[0.2em] uppercase ${isDark ? "text-gold" : "text-gold-dark"}`}>
            {eyebrow}
          </span>
          <span className={`w-5 sm:w-6 h-[1.5px] ${isDark ? "bg-gold" : "bg-gold-dark"}`} aria-hidden="true" />
        </div>
      )}

      <h2
        className={`font-playfair text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`text-xs xs:text-sm sm:text-base leading-relaxed ${
            isDark ? "text-muted" : "text-dark-text/75"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
