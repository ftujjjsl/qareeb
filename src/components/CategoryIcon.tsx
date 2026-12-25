import React from "react";
import {
  Briefcase,
  Building2,
  FolderOpen,
  GraduationCap,
  HeartHandshake,
  Home,
  IdCard,
  Users,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  IdCard,
  Users,
  GraduationCap,
  Briefcase,
  Home,
  HeartHandshake,
  Building2,
  FolderOpen,
};

export function CategoryIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] || FolderOpen;
  return <Icon className={className} />;
}
