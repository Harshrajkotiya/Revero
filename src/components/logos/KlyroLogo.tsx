export default function KlyroLogo() {
  return (
    <div className="flex items-center gap-2 text-black">
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path
          d="M5 4 V20 M19 4 L8 12 L19 20"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-lg font-semibold tracking-wide uppercase">
        Klyro
      </span>
    </div>
  );
}
