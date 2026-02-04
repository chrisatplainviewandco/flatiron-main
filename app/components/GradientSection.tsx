import { ReactNode } from "react";

interface GradientSectionProps {
  children: ReactNode;
}

export default function GradientSection({ children }: GradientSectionProps) {
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #F6F6F6 100%)",
      }}
    >
      {children}
    </div>
  );
}
