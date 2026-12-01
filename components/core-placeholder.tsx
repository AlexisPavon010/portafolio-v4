export function CorePlaceholder() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(255,77,28,0.38),rgba(139,108,255,0.08)_46%,transparent_70%)]" />
      <div className="orbit left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2" />
      <div className="orbit orbit-b left-1/2 top-1/2 h-[46%] w-[78%] -translate-x-1/2 -translate-y-1/2" />
      <span className="absolute left-[30%] top-[34%] h-2 w-2 rounded-full bg-orange shadow-[0_0_16px_#ff4d1c]" />
      <span className="absolute left-[62%] top-[28%] h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_12px_#8b6cff]" />
      <span className="absolute left-[58%] top-[64%] h-2 w-2 rounded-full bg-cyan shadow-[0_0_16px_#3ee0ff]" />
    </div>
  );
}
