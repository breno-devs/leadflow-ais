export function MeshBackground() {
  const blobs = [
    {
      className:
        "absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full blur-[120px] animate-drift-a",
      color: "rgba(99,102,241,0.45)",
    },
    {
      className:
        "absolute top-1/3 -right-32 h-[440px] w-[440px] rounded-full blur-[120px] animate-drift-b",
      color: "rgba(56,189,248,0.32)",
    },
    {
      className:
        "absolute bottom-0 left-1/4 h-[380px] w-[380px] rounded-full blur-[120px] animate-drift-c",
      color: "rgba(244,114,182,0.22)",
    },
  ]

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {blobs.map((b, i) => (
        <div
          key={i}
          className={b.className}
          style={{
            background: `radial-gradient(circle, ${b.color}, transparent 70%)`,
            willChange: "transform",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-grid-fine opacity-[0.5] mask-radial-fade" />
    </div>
  )
}
