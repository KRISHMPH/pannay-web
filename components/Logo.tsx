export default function Logo({ showText = true }: { showText?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#121620" stroke="#1f2633" strokeWidth="1.5" />
        <path
          d="M11 9H20.5C23.5376 9 26 11.4624 26 14.5C26 17.5376 23.5376 20 20.5 20H15.5V27H11V9Z"
          fill="#00e5ff"
        />
        <rect x="15.5" y="13" width="5" height="3.2" rx="1.6" fill="#090b10" />
        <path d="M21 24L25 27H21V24Z" fill="#22c55e" />
      </svg>
      {showText && (
        <span className="text-xl font-extrabold tracking-tight text-slate-100">
          PANNAY<span className="text-accent">.in</span>
        </span>
      )}
    </div>
  );
}
