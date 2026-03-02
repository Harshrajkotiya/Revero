import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

interface CTAButtonProps {
  label: string;
  href?: string;
  icon?: LucideIcon;
  iconSize?: number;
  bg?: string;
  color?: string;
  showArrow?: boolean;
  arrowHref?: string;
  className?: string;
  fontSize?: string;
  onClick?: () => void;
  onArrowClick?: () => void;

  /** Enable bottom box shadow (default: false) */
  withShadow?: boolean;
}

export default function CTAButton({
  label,
  href = "#",
  icon: Icon,
  iconSize = 14,
  bg = "#1a1a1a",
  color = "#ffffff",
  showArrow = true,
  arrowHref,
  className = "",
  fontSize = "text-sm",
  onClick,
  onArrowClick,
  withShadow = true,
}: CTAButtonProps) {
  const sharedPillClass =
    "flex items-center justify-center transition-opacity hover:opacity-90 font-semibold";

  const shadowStyle = withShadow ? { boxShadow: "0 5px 0 #1a1a1a" } : {};

  return (
    <div className={`flex items-center ${className}`}>
      {/* Main Button */}
      <Link
        href={href}
        onClick={onClick}
        className={`${sharedPillClass} ${fontSize} gap-2 rounded-full !py-2 !px-4 
transition-all duration-200 ease-out 
hover:-translate-y-1 active:translate-y-0`}
        style={{
          background: bg,
          color,
          border: "1px solid #1a1a1a",
          transition: "all 0.2s ease",

          ...shadowStyle,
        }}
      >
        {Icon && <Icon size={iconSize} strokeWidth={2} />}
        {label}
      </Link>

      {/* Arrow */}
      {showArrow && (
        <Link
          href={arrowHref ?? href}
          onClick={onArrowClick}
          className={`${sharedPillClass} ${fontSize} gap-2 rounded-full !p-3
transition-all duration-200 ease-out 
hover:-translate-y-1 active:translate-y-0`}
          style={{
            background: bg,
            color,
            border: "1px solid #1a1a1a",
            transition: "all 0.2s ease",

            ...shadowStyle,
          }}
          aria-label={`${label} – go`}
        >
          <ArrowUpRight size={iconSize} strokeWidth={2.5} />
        </Link>
      )}
    </div>
  );
}
