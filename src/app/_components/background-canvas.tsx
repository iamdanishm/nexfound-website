export default function BackgroundCanvas() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      {/* Subtle Top Champagne Feather Halo */}
      <div
        className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[1200px] h-[650px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(223, 202, 159, 0.08) 0%, rgba(223, 202, 159, 0.015) 50%, transparent 72%)",
        }}
      />

      {/* Lightweight CSS Dot Grid (Zero Main-Thread Canvas Overhead) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Reading Clarity Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(3, 3, 5, 0.25) 0%, transparent 75%)",
        }}
      />
    </div>
  );
}
