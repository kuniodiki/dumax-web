import React from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: React.ElementType;
}

export function Section({
  children,
  className = "",
  id,
  as: Component = "section",
}: SectionProps) {
  return (
    <Component
      id={id}
      className={`py-14 sm:py-20 lg:py-24 ${className}`.trim()}
    >
      {children}
    </Component>
  );
}

export default Section;
