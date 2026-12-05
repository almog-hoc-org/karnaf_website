interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  size?: "sm" | "md" | "lg";
  /** Render a soft accent radial glow inside the section */
  glow?: "top-end" | "bottom" | "center" | "none";
}

const padBy = {
  sm: "py-section-sm",
  md: "py-section-md",
  lg: "py-section-lg",
};

/** A dark "ink" island: flat ink with grain. `glow` is accepted for
    existing call sites and ignored — no coloured glows (DESIGN.md). */
export const SectionDark = ({
  children,
  className = "",
  id,
  size = "lg",
}: SectionProps) => (
  <section
    id={id}
    className={`surface-dark relative overflow-hidden ${padBy[size]} ${className}`}
    style={{
      backgroundColor: "hsl(217 50% 8%)",
      color: "hsl(36 33% 95%)",
    }}
  >
    <div className="absolute inset-0 grain-texture pointer-events-none" />
    <div className="relative">{children}</div>
  </section>
);

/** Light cream section, the default cadence between cinematic dark blocks */
export const SectionLight = ({
  children,
  className = "",
  id,
  size = "lg",
}: SectionProps) => (
  <section
    id={id}
    className={`relative bg-background ${padBy[size]} ${className}`}
  >
    {children}
  </section>
);
