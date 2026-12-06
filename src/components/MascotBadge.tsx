import type { MascotOutfit, MascotVariant } from "@/lib/mascot";
import Mascot from "@/components/Mascot";

export default function MascotBadge({
  className = "",
  label,
  outfit,
  pose = "wave",
  variant,
}: {
  className?: string;
  label: string;
  outfit: MascotOutfit;
  pose?: "climb" | "wave";
  variant: MascotVariant;
}) {
  return (
    <div
      className={`mascot-badge mascot-badge-${variant} ${className}`}
      role="img"
      aria-label={label}
    >
      <Mascot
        className="mascot-badge-character"
        outfit={outfit}
        pose={pose}
        variant={variant}
      />
    </div>
  );
}
