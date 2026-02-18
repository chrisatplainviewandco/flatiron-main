import React from "react";

interface Stat {
  value: string;
  label: string;
}

interface StatsGridProps {
  stats: Stat[];
  columns?: 2 | 3 | 4;
  alignment?: "left" | "center";
  valueSize?: "xl" | "md";
  labelStyle?: "display" | "body";
  className?: string;
}

/**
 * Reusable stats grid component for displaying key metrics
 * - Flexible column layout (2, 3, or 4 columns)
 * - Configurable text alignment and value size
 * - Large blue numbers with supporting labels
 */
const StatsGrid: React.FC<StatsGridProps> = ({
  stats,
  columns = 4,
  alignment = "left",
  valueSize = "xl",
  labelStyle = "display",
  className = "",
}) => {
  const gridColsClass = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  }[columns];

  const alignmentClass = {
    left: "text-center md:text-left",
    center: "text-center",
  }[alignment];

  const valueSizeClass = {
    xl: "text-display-lg",
    md: "text-display-md",
  }[valueSize];

  const labelSizeClass = {
    xl: "text-display-sm",
    md: "text-display-sm",
  }[valueSize];

  return (
    <div className={`grid ${gridColsClass} gap-8 lg:gap-16 ${className}`}>
      {stats.map((stat, index) => (
        <div key={index} className={alignmentClass}>
          {/* Large value in brand blue */}
          <div className={`${valueSizeClass} font-normal text-primary-blue`}>
            {stat.value}
          </div>
          {/* Supporting label in black */}
          <div
            className={`${labelStyle === "body" ? "text-body-lg" : labelSizeClass} text-neutral-gray-900 mt-2`}
          >
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
