import { siteConfig } from "@/lib/site-config";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: { icon: 32, text: "text-lg" },
  md: { icon: 40, text: "text-xl" },
  lg: { icon: 52, text: "text-2xl" },
};

export function Logo({ className = "", showText = true, size = "md" }: LogoProps) {
  const s = sizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <circle cx="24" cy="24" r="24" fill="#2D6A4F" />
        <path
          d="M12 28L22 24L28 18L36 16L32 24L36 30L28 28L22 32L12 28Z"
          fill="#95D5B2"
        />
        <path
          d="M28 18L36 16L32 24"
          stroke="#F4A261"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="34" cy="14" r="2" fill="#E9C46A" />
      </svg>
      {showText && (
        <div className="leading-tight">
          <span className={`font-bold text-forest ${s.text}`}>
            {siteConfig.name}
          </span>
          <span className="block text-xs font-medium text-sage -mt-0.5">
            Travel Agency
          </span>
        </div>
      )}
    </div>
  );
}
