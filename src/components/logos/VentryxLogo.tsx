export default function VentryxLogo() {
  return (
    <div className="flex items-center gap-2 text-black">
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path
          d="M3 4 L12 20 L21 4"
          stroke="currentColor"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-lg font-semibold tracking-wide uppercase">
        Ventryx
      </span>
    </div>
  );
}
