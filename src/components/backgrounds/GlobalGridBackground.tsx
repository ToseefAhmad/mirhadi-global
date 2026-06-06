export function GlobalGridBackground({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,166,166,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,166,166,0.06) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
        maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
      }}
    />
  );
}
