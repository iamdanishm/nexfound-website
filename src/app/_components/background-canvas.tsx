export default function BackgroundCanvas() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#000000]">
      {/* Subtle Top Neutral Vignette */}
      <div
        className="absolute -top-[25%] left-1/2 -translate-x-1/2 w-[1100px] h-[550px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.035) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
