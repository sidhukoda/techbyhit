import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 32, textClass: "text-[1.2rem]" },
  md: { icon: 36, textClass: "text-[1.34rem]" },
  lg: { icon: 40, textClass: "text-[1.48rem]" },
} as const;

export function BrandLogo({
  variant = "light",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const { icon, textClass } = SIZE_MAP[size];
  const markSrc =
    variant === "dark" ? "/brand/logo-mark-dark.png" : "/brand/logo-mark-light.png";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src={markSrc}
        alt=""
        aria-hidden="true"
        width={icon}
        height={icon}
        unoptimized
        priority
        className="h-auto w-auto shrink-0 object-contain"
        style={{ width: icon, height: icon }}
      />
      <span
        aria-hidden="true"
        className={`font-[var(--font-heading)] font-extrabold leading-none tracking-[-0.03em] ${textClass}`}
      >
        <span className="bg-gradient-to-r from-[#005CE6] via-[#0099FF] to-[#00CFFF] bg-clip-text text-transparent">
          Techby
        </span>
        <span className="bg-gradient-to-r from-[#FF7A00] via-[#FF9900] to-[#FFC107] bg-clip-text text-transparent">
          HIT
        </span>
      </span>
      <span className="sr-only">TechbyHIT</span>
    </span>
  );
}
