import {
  Stethoscope,
  Sparkles,
  AlignCenter,
  Component,
  Microscope,
  Baby,
  Scan,
  ScanLine,
  Syringe,
  Zap,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  Sparkles,
  AlignCenter,
  Component,
  Microscope,
  Baby,
  Scan,
  ScanLine,
  Syringe,
  Zap,
};

/** Resolves a content-defined icon name (string, so `content/` stays framework-agnostic data) to a Lucide icon. */
export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const LucideComponent = iconMap[name] ?? Sparkles;
  return <LucideComponent className={className} aria-hidden="true" />;
}
