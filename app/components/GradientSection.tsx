import { ReactNode } from "react";

interface GradientSectionProps {
  children: ReactNode;
}

export default function GradientSection({ children }: GradientSectionProps) {
  return (
    <div className="bg-linear-to-b from-neutral-white to-neutral-gray-100">
      {children}
    </div>
  );
}
