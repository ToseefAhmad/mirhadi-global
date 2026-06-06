import {
  Plane,
  FileCheck,
  Landmark,
  Ticket,
  GraduationCap,
  FileText,
  Ship,
  Briefcase,
} from "lucide-react";
import type { ServiceIconName } from "@/config/services";
import { cn } from "@/lib/utils";

type ServiceIconProps = {
  name: ServiceIconName;
  className?: string;
};

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const props = { className: cn(className), "aria-hidden": true as const };

  switch (name) {
    case "plane":
      return <Plane {...props} />;
    case "file-check":
      return <FileCheck {...props} />;
    case "landmark":
      return <Landmark {...props} />;
    case "ticket":
      return <Ticket {...props} />;
    case "graduation-cap":
      return <GraduationCap {...props} />;
    case "file-text":
      return <FileText {...props} />;
    case "ship":
      return <Ship {...props} />;
    case "briefcase":
      return <Briefcase {...props} />;
    default:
      return <Plane {...props} />;
  }
}
