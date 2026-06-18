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
          d="M14 28c2-6 6-10 10-12 4 2 8 6 10 12"
          stroke="#95D5B2"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="20" cy="22" rx="2" ry="2.5" fill="#F8FAF5" />
        <ellipse cx="28" cy="22" rx="2" ry="2.5" fill="#F8FAF5" />
        <path
          d="M22 26c1 1.5 3 1.5 4 0"
          stroke="#F8FAF5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M30 14l4-2 2 4-6 2"
          stroke="#F4A261"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="34" cy="12" r="1.5" fill="#F4A261" />
      </svg>
      {showText && (
        <div className="leading-tight">
          <span className={`font-bold text-forest ${s.text}`}>
            {siteConfig.name}
          </span>
          <span className="block text-xs font-medium text-sage -mt-0.5">
            Pet Travel Agency
          </span>
        </div>
      )}
    </div>
  );
}
