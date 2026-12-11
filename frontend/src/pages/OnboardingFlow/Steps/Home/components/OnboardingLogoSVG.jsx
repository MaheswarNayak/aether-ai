import { useTheme } from "@/hooks/useTheme";

/** Large, faint monochrome Titanium Aether AI mark used as the onboarding backdrop. */
export function OnboardingLogoSVG() {
  const { isLight } = useTheme();
  return (
    <svg
      viewBox="0 0 640 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="aether_onboarding_grad"
          x1="80"
          y1="500"
          x2="560"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#64748B" />
          <stop offset="0.55" stopColor="#CBD5E1" />
          <stop offset="1" stopColor="#F8FAFC" />
        </linearGradient>
        <filter
          id="aether_onboarding_blur"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <g opacity={isLight ? 0.25 : 0.16}>
        <path
          d="M110 480 L320 40 L530 480"
          stroke="url(#aether_onboarding_grad)"
          strokeWidth="52"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#aether_onboarding_blur)"
        />
        <path
          d="M110 480 L320 40 L530 480"
          stroke="url(#aether_onboarding_grad)"
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="320" cy="340" r="42" fill="url(#aether_onboarding_grad)" />
      </g>
    </svg>
  );
}
