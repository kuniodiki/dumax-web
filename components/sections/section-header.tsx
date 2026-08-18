import React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  alignment?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  alignment = "left",
  theme = "light",
  className = "",
}: SectionHeaderProps) {
  const isDark = theme === "dark";
  const isCenter = alignment === "center";

  const alignContainerClass = isCenter ? "text-center mx-auto" : "text-left";
  const alignDescClass = isCenter ? "mx-auto" : "";

  const eyebrowColorClass = isDark
    ? "text-brand-green"
    : "text-text-secondary";

  const titleColorClass = isDark
    ? "text-text-inverse"
    : "text-text-primary";

  const descColorClass = isDark
    ? "text-text-inverse-secondary"
    : "text-text-secondary";

  return (
    <div
      className={`max-w-[760px] ${alignContainerClass} ${className}`.trim()}
    >
      {eyebrow && (
        <span
          className={`text-eyebrow block mb-3 font-medium ${eyebrowColorClass}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`text-h2 font-bold ${titleColorClass}`}>{title}</h2>
      {description && (
        <p
          className={`text-body-lg mt-4 max-w-[640px] ${alignDescClass} ${descColorClass}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
