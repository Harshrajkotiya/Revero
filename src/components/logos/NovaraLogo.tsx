export default function NovaraLogo() {
  return (
    <div className="flex items-center gap-2 text-black">
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="4"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
      </svg>
      <span className="text-lg font-semibold tracking-wide uppercase">
        Novara
      </span>
    </div>
  );
}
