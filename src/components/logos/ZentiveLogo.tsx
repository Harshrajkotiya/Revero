export default function ZentiveLogo() {
  return (
    <div className="flex items-center gap-2 text-black">
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <circle cx="6" cy="6" r="2" fill="currentColor" />
        <circle cx="18" cy="6" r="2" fill="currentColor" />
        <circle cx="12" cy="18" r="2" fill="currentColor" />
        <path
          d="M8 6 H16 M7.5 7.5 L11 16 M16.5 7.5 L13 16"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
      <span className="text-lg font-semibold tracking-wide uppercase">
        Zentive
      </span>
    </div>
  );
}
