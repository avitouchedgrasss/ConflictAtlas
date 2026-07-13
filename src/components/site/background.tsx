export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* drifting aurora orbs */}
      <div
        className="animate-aurora absolute -top-[18rem] left-[8%] h-[40rem] w-[40rem] rounded-full opacity-50 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--accent) 50%, transparent), transparent 65%)",
        }}
      />
      <div
        className="animate-aurora absolute top-[28%] right-[-12%] h-[42rem] w-[42rem] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--accent-2) 45%, transparent), transparent 65%)",
          animationDelay: "-9s",
        }}
      />
      <div
        className="animate-aurora absolute bottom-[-14rem] left-[30%] h-[38rem] w-[38rem] rounded-full opacity-30 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--accent) 35%, transparent), transparent 65%)",
          animationDelay: "-16s",
        }}
      />

      {/* faint grid */}
      <div
        className="atlas-grid absolute inset-0 opacity-70"
        style={{
          maskImage:
            "radial-gradient(circle at 50% 28%, black, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 28%, black, transparent 78%)",
        }}
      />

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(130% 90% at 50% -10%, transparent 55%, color-mix(in oklab, var(--background) 92%, transparent))",
        }}
      />
    </div>
  );
}
