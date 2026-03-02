export default function OrvexLogo() {
  return (
    <div className="flex items-center gap-2 text-black">
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <circle
          cx="12"
          cy="12"
          r="7"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className="text-lg font-semibold tracking-wide uppercase">
        Orvex
      </span>
    </div>
  );
}
