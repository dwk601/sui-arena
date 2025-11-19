import { ReactNode } from "react";

interface LayoutWrapperProps {
  children: ReactNode;
  className?: string;
}

export function LayoutWrapper({ children, className = "" }: LayoutWrapperProps) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: "default" | "muted";
}

export function Section({ children, className = "", background = "default" }: SectionProps) {
  const bgClass = background === "muted"
    ? "bg-neutral-50 dark:bg-neutral-950"
    : "";

  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${bgClass} ${className}`}>
      <LayoutWrapper>{children}</LayoutWrapper>
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeader({ title, description, centered = true }: SectionHeaderProps) {
  return (
    <div className={`mb-12 sm:mb-16 ${centered ? "text-center" : ""}`}>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      )}
    </div>
  );
}

interface GridProps {
  children: ReactNode;
  cols?: 1 | 2 | 3 | 4;
  gap?: 4 | 6 | 8;
  className?: string;
}

export function Grid({ children, cols = 1, gap = 6, className = "" }: GridProps) {
  const colsClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  }[cols];

  const gapClass = gap === 4 ? "gap-4" : gap === 6 ? "gap-6" : "gap-8";

  return (
    <div className={`grid ${colsClass} ${gapClass} ${className}`}>
      {children}
    </div>
  );
}

interface FlexProps {
  children: ReactNode;
  direction?: "row" | "col";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "between" | "around" | "evenly";
  gap?: 2 | 4 | 6 | 8;
  className?: string;
}

export function Flex({
  children,
  direction = "row",
  align = "start",
  justify = "start",
  gap = 4,
  className = ""
}: FlexProps) {
  const directionClass = direction === "col" ? "flex-col" : "flex-row";
  const alignClass = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  }[align];
  const justifyClass = {
    start: "justify-start",
    center: "justify-center",
    between: "justify-between",
    around: "justify-around",
    evenly: "justify-evenly",
  }[justify];
  const gapClass = {
    2: "gap-2",
    4: "gap-4",
    6: "gap-6",
    8: "gap-8",
  }[gap];

  return (
    <div className={`flex ${directionClass} ${alignClass} ${justifyClass} ${gapClass} ${className}`}>
      {children}
    </div>
  );
}
